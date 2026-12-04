import { execFileSync } from 'node:child_process';

/** Identify the checked-out source, not a publication date or research approval. */
export function sourceIdentity(cwd = process.cwd(), run = execFileSync) {
  try {
    const git = args => run('git',args,{cwd,encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim();
    const revision = git(['rev-parse','--verify','HEAD']);
    const committedAt = git(['show','-s','--format=%cI',revision]);
    if(!/^[0-9a-f]{40}$/.test(revision) || !/^\d{4}-\d{2}-\d{2}T/.test(committedAt) ||
       !Number.isFinite(Date.parse(committedAt))) throw new Error('Invalid source identity');
    const trackedChanges = !!git(['status','--porcelain','--untracked-files=no']);
    return { revision, committedAt, trackedChanges };
  } catch {
    return { revision:null, committedAt:null, trackedChanges:null };
  }
}

export function sourceIdentityLabel(identity) {
  if (!identity.revision) return 'Source revision unavailable';
  return 'Source revision: '+identity.revision.slice(0,12)+' · commit date '+identity.committedAt.slice(0,10)
    +(identity.trackedChanges?' · local tracked changes':'');
}
