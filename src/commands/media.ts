import { PostQueenAPI } from '../api';
import { getConfig } from '../config';

export async function listMedia(args: any) {
  const config = getConfig();
  const api = new PostQueenAPI(config);

  const page = args.page ?? 1;
  if (!Number.isInteger(page) || page < 1) {
    console.error('❌ --page must be a whole number from 1');
    process.exit(1);
  }

  try {
    const result = await api.listMedia(page, args.search, args.type);
    console.log(`🖼️  Media library, page ${page}:`);
    console.log(JSON.stringify(result, null, 2));
    return result;
  } catch (error: any) {
    console.error('❌ Failed to list media:', error.message);
    process.exit(1);
  }
}

export async function getMediaStatus(args: any) {
  const config = getConfig();
  const api = new PostQueenAPI(config);

  if (!args.id) {
    console.error('❌ Media ID is required');
    process.exit(1);
  }

  try {
    const result = await api.getMediaStatus(args.id);
    console.log(`🎞️  Media ${args.id}:`);
    console.log(JSON.stringify(result, null, 2));
    return result;
  } catch (error: any) {
    console.error('❌ Failed to get media status:', error.message);
    process.exit(1);
  }
}
