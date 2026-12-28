import { e2eFixtureId, seedE2eProfiles } from '../../../lib/e2e-fixtures.mjs';

export async function prepare({ ctx }) {
  const { vars } = ctx;
  vars.sender = e2eFixtureId(ctx, 'chat-sender');
  vars.recipient = e2eFixtureId(ctx, 'chat-recipient');
  vars.other = e2eFixtureId(ctx, 'chat-other');
  vars.decliner = e2eFixtureId(ctx, 'chat-decliner');
  vars.observer = e2eFixtureId(ctx, 'chat-observer');
  await seedE2eProfiles(ctx, [
    { id: vars.sender, name: 'Chat Sender', initials: 'CS' },
    { id: vars.recipient, name: 'Chat Recipient', initials: 'CR', images: ['recipient.jpg'] },
    { id: vars.other, name: 'Other Recipient', initials: 'OR', images: ['other.jpg'] },
    { id: vars.decliner, name: 'Declining Recipient', initials: 'DR' }
  ]);
  return {};
}
