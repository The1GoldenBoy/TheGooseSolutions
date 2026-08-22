#!/usr/bin/env node
/*
 * Goose HubSpot CRM check — THE-34
 * Safe by default: dry-run only. Live mode is read-only and never writes.
 */

const HUBSPOT_BASE_URL = 'https://api.hubapi.com';

const PIPELINE = {
  label: 'Goose Acquisition Pipeline',
  stages: [
    { key: 'new_prospect', label: 'New prospect', probability: '0.05' },
    { key: 'qualified', label: 'Qualified', probability: '0.10' },
    { key: 'contacted', label: 'Contacted', probability: '0.20' },
    { key: 'positive_reply', label: 'Positive reply', probability: '0.40' },
    { key: 'call_booked', label: 'Call booked', probability: '0.60' },
    { key: 'proposal_sent', label: 'Proposal sent', probability: '0.80' },
    { key: 'won', label: 'Won', probability: '1.00' },
    { key: 'lost', label: 'Lost', probability: '0.00' },
  ],
};

const REQUIRED_CUSTOM_PROPERTIES = {
  companies: [
    'goose_icp_segment',
    'goose_pain_signal',
    'goose_automation_opportunity',
    'goose_fit_score',
    'goose_risk_level',
    'goose_recommended_offer',
    'goose_source_system',
    'goose_last_agent_reviewed_at',
  ],
  contacts: [
    'goose_personalization_angle',
    'goose_contact_priority',
    'goose_outreach_status',
    'goose_linear_followup_issue',
  ],
  deals: [
    'goose_offer_type',
    'goose_pilot_scope',
    'goose_success_metric',
    'goose_linear_issue',
    'goose_approval_status',
  ],
};

const INTERNAL_TEST_FIXTURE = {
  company: {
    name: 'Goose Internal Test Company',
    domain: 'example.invalid',
    city: 'Orford',
    state: 'QC',
    country: 'Canada',
    goose_icp_segment: 'internal-test',
    goose_source_system: 'THE-34 dry-run',
  },
  contact: {
    email: 'goose-internal-test@example.invalid',
    firstname: 'Goose',
    lastname: 'Test',
    jobtitle: 'Internal QA Fixture',
    goose_outreach_status: 'not-approved-no-outreach',
  },
  deal: {
    dealname: 'Goose Internal Test Deal — DO NOT SEND',
    amount: '0',
    goose_offer_type: 'internal-test',
    goose_approval_status: 'not-approved',
  },
};

function usage() {
  console.log(`Goose HubSpot CRM check — safe modes only\n\nUsage:\n  npm run crm:check -- --dry-run\n  npm run crm:check -- --live-readonly\n\nModes:\n  --dry-run        Validate local pipeline/mapping fixture. No HubSpot token needed.\n  --live-readonly  Validate token and read account/pipeline/property metadata. No writes.\n\nNotes:\n  Token env var: HUBSPOT_PRIVATE_APP_TOKEN or HUBSPOT_ACCESS_TOKEN.\n  This script intentionally has no write mode until Max approves a separate write-scoped issue.\n`);
}

function getToken() {
  return process.env.HUBSPOT_PRIVATE_APP_TOKEN || process.env.HUBSPOT_ACCESS_TOKEN || '';
}

async function hubspotGet(path, token) {
  const response = await fetch(`${HUBSPOT_BASE_URL}${path}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  const text = await response.text();
  let body;
  try {
    body = text ? JSON.parse(text) : {};
  } catch {
    body = { raw: text };
  }

  if (!response.ok) {
    const message = body?.message || body?.raw || 'Unknown HubSpot API error';
    throw new Error(`${response.status} ${response.statusText}: ${message}`);
  }

  return body;
}

function assertPipelineDefinition() {
  if (PIPELINE.stages.length !== 8) {
    throw new Error(`Expected 8 stages, found ${PIPELINE.stages.length}`);
  }

  const labels = PIPELINE.stages.map((stage) => stage.label);
  const expected = [
    'New prospect',
    'Qualified',
    'Contacted',
    'Positive reply',
    'Call booked',
    'Proposal sent',
    'Won',
    'Lost',
  ];

  for (const label of expected) {
    if (!labels.includes(label)) {
      throw new Error(`Missing stage: ${label}`);
    }
  }

  for (const stage of PIPELINE.stages) {
    const p = Number(stage.probability);
    if (Number.isNaN(p) || p < 0 || p > 1) {
      throw new Error(`Invalid probability for ${stage.label}: ${stage.probability}`);
    }
  }
}

function runDryRun() {
  assertPipelineDefinition();

  const output = {
    mode: 'dry-run',
    liveWrites: false,
    liveReads: false,
    pipeline: PIPELINE,
    requiredCustomProperties: REQUIRED_CUSTOM_PROPERTIES,
    internalTestFixture: INTERNAL_TEST_FIXTURE,
    approvalGates: [
      'No real client/prospect data before Max approval.',
      'No outbound email/DM before Max approval.',
      'No HubSpot writes in this script.',
      'Separate Linear issue required before write mode is added.',
    ],
  };

  console.log(JSON.stringify(output, null, 2));
}

async function runLiveReadonly() {
  assertPipelineDefinition();

  const token = getToken();
  if (!token) {
    throw new Error('Missing HUBSPOT_PRIVATE_APP_TOKEN or HUBSPOT_ACCESS_TOKEN. Add a read-only HubSpot Private App token first.');
  }

  const [account, owners, pipelines, companyProperties, contactProperties, dealProperties] = await Promise.all([
    hubspotGet('/account-info/v3/details', token),
    hubspotGet('/crm/v3/owners/?limit=5', token),
    hubspotGet('/crm/v3/pipelines/deals', token),
    hubspotGet('/crm/v3/properties/companies', token),
    hubspotGet('/crm/v3/properties/contacts', token),
    hubspotGet('/crm/v3/properties/deals', token),
  ]);

  const propertySets = {
    companies: new Set((companyProperties.results || []).map((property) => property.name)),
    contacts: new Set((contactProperties.results || []).map((property) => property.name)),
    deals: new Set((dealProperties.results || []).map((property) => property.name)),
  };

  const missingCustomProperties = Object.fromEntries(
    Object.entries(REQUIRED_CUSTOM_PROPERTIES).map(([objectType, names]) => [
      objectType,
      names.filter((name) => !propertySets[objectType].has(name)),
    ]),
  );

  const pipelineSummaries = (pipelines.results || []).map((pipeline) => ({
    id: pipeline.id,
    label: pipeline.label,
    stageLabels: (pipeline.stages || []).map((stage) => stage.label),
  }));

  const exactPipelineExists = pipelineSummaries.some((pipeline) => pipeline.label === PIPELINE.label);

  const output = {
    mode: 'live-readonly',
    liveWrites: false,
    account: {
      portalId: account.portalId,
      timeZone: account.timeZone,
      companyCurrency: account.companyCurrency,
      utcOffset: account.utcOffset,
    },
    ownersSampleCount: (owners.results || []).length,
    existingDealPipelines: pipelineSummaries,
    desiredPipeline: PIPELINE,
    exactPipelineExists,
    missingCustomProperties,
    nextApprovalNeeded: exactPipelineExists
      ? 'Max approval before any test contact/company/deal write.'
      : 'Max approval before Enzo creates the Goose Acquisition Pipeline and custom properties.',
  };

  console.log(JSON.stringify(output, null, 2));
}

async function main() {
  const args = process.argv.slice(2);

  if (args.includes('--help') || args.includes('-h') || args.length === 0) {
    usage();
    process.exit(args.length === 0 ? 1 : 0);
  }

  if (args.includes('--dry-run')) {
    runDryRun();
    return;
  }

  if (args.includes('--live-readonly')) {
    await runLiveReadonly();
    return;
  }

  throw new Error(`Unsupported mode: ${args.join(' ')}. Use --dry-run or --live-readonly.`);
}

main().catch((error) => {
  console.error(`HubSpot CRM check failed: ${error.message}`);
  process.exit(1);
});
