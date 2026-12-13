import path from 'node:path';
import {execFileSync} from 'node:child_process';

async function gql(query, variables) {
  const r = await fetch('https://api.buffer.com', {method: 'POST',
    headers: {Authorization: `Bearer ${process.env.BUFFER_API_KEY}`, 'Content-Type': 'application/json'},
    body: JSON.stringify({query, variables})});
  const j = await r.json();
  if (j.errors) throw new Error('Buffer: ' + j.errors.map(e => e.message).join('; '));
  return j.data;
}

export async function channels() {
  const {account} = await gql('query { account { organizations { id } } }');
  const {channels} = await gql('query($i: ChannelsInput!) { channels(input: $i) { id service } }',
    {i: {organizationId: account.organizations[0].id}});
  const list = channels.filter(c => ['instagram', 'youtube', 'tiktok'].includes(c.service));
  if (list.length < 3) throw new Error('יש לחבר ב-Buffer את אינסטגרם, יוטיוב וטיקטוק');
  return list;
}

// שעון ישראל ל-UTC, כולל שעון קיץ
export function slot(date, time) {
  const guess = new Date(`${date}T${time}:00Z`);
  const local = new Date(guess.toLocaleString('en-US', {timeZone: 'Asia/Jerusalem'}));
  const utc = new Date(guess.toLocaleString('en-US', {timeZone: 'UTC'}));
  const t = new Date(guess - (local - utc));
  return new Date(Math.max(t, Date.now() + 10 * 6e4)).toISOString();
}

export async function publish(file, s, chans, dueAt) {
  const tag = `v-${Date.now()}`;
  execFileSync('gh', ['release', 'create', tag, file, '--title', tag, '--notes', 'video'], {stdio: 'inherit'});
  const url = `https://github.com/${process.env.GITHUB_REPOSITORY}/releases/download/${tag}/${path.basename(file)}`;
  const meta = {
    instagram: {type: 'reel', shouldShareToFeed: true, isAiGenerated: true},
    youtube: {title: s.title.slice(0, 95), categoryId: '25', privacy: 'public', isAiGenerated: true},
    tiktok: {isAiGenerated: true},
  };
  let ok = 0;
  for (const c of chans) {
    try {
      const {createPost} = await gql(`mutation($input: CreatePostInput!) { createPost(input: $input) {
        ... on PostActionSuccess { post { id } } ... on MutationError { message } } }`,
        {input: {channelId: c.id, text: s.caption, schedulingType: 'automatic', mode: 'customScheduled', dueAt,
          assets: [{video: {url}}], metadata: {[c.service]: meta[c.service]}}});
      if (!createPost.post) throw new Error(createPost.message);
      ok++;
    } catch (e) { console.error(c.service, e.message); process.exitCode = 1; }
  }
  return ok > 0;
}
