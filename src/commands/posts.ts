import { PostQueenAPI } from '../api';
import { getConfig } from '../config';
import { readFileSync, existsSync } from 'fs';

export async function getMissingContent(args: any) {
  const config = getConfig();
  const api = new PostQueenAPI(config);

  if (!args.id) {
    console.error('❌ Post ID is required');
    process.exit(1);
  }

  try {
    const result = await api.getMissingContent(args.id);
    console.log(JSON.stringify(result, null, 2));
    return result;
  } catch (error: any) {
    console.error('❌ Failed to get missing content:', error.message);
    process.exit(1);
  }
}

export async function connectPost(args: any) {
  const config = getConfig();
  const api = new PostQueenAPI(config);

  if (!args.id) {
    console.error('❌ Post ID is required');
    process.exit(1);
  }

  if (!args.releaseId) {
    console.error('❌ --release-id is required');
    process.exit(1);
  }

  try {
    const result = await api.updateReleaseId(args.id, args.releaseId);
    console.log(`✅ Post ${args.id} connected to release ${args.releaseId}`);
    console.log(JSON.stringify(result, null, 2));
    return result;
  } catch (error: any) {
    console.error('❌ Failed to connect post:', error.message);
    process.exit(1);
  }
}

export async function createPost(args: any) {
  const config = getConfig();
  const api = new PostQueenAPI(config);

  // Support both simple and complex post creation
  let postData: any;

  if (args.json) {
    // Load from JSON file for complex posts with comments and media
    try {
      const jsonPath = args.json;
      if (!existsSync(jsonPath)) {
        console.error(`❌ JSON file not found: ${jsonPath}`);
        process.exit(1);
      }
      const jsonContent = readFileSync(jsonPath, 'utf-8');
      postData = JSON.parse(jsonContent);
      // Recorded as a CLI post, as the flags below are; a file that names its
      // own creationMethod keeps it
      if (postData && typeof postData === 'object' && !Array.isArray(postData)) {
        postData.creationMethod ??= 'CLI';
      }
    } catch (error: any) {
      console.error('❌ Failed to parse JSON file:', error.message);
      process.exit(1);
    }
  } else {
    const integrations = args.integrations
      ? args.integrations.split(',').map((id: string) => id.trim())
      : [];

    // "id1," or "id1,,id2" splits into an empty ID, which the API would reject
    if (integrations.length === 0 || integrations.includes('')) {
      console.error(`❌ Empty integration ID in --integrations "${args.integrations}"`);
      console.error('Use -i or --integrations to specify integration IDs');
      console.error('Run "postqueen integrations:list" to see available integrations');
      process.exit(1);
    }

    // Support multiple -c and -m flags
    // Normalize to arrays
    const contents = Array.isArray(args.content) ? args.content : [args.content];
    const medias = Array.isArray(args.media) ? args.media : (args.media ? [args.media] : []);

    if (!contents[0]) {
      console.error('❌ At least one -c/--content is required');
      process.exit(1);
    }

    // Build value array by pairing contents with their media
    const values = contents.map((content: string, index: number) => {
      const mediaForThisContent = medias[index];
      const images = mediaForThisContent
        ? mediaForThisContent.split(',').map((img: string) => ({
            id: Math.random().toString(36).substring(7),
            path: img.trim(),
          }))
        : [];

      return {
        content: content,
        image: images,
        delay: args?.delay || 0,
      };
    });

    // Parse provider-specific settings if provided
    // Note: __type is automatically added by the backend based on integration ID
    let settings: any = undefined;

    if (args.settings) {
      try {
        settings = typeof args.settings === 'string'
          ? JSON.parse(args.settings)
          : args.settings;
      } catch (error: any) {
        console.error('❌ Failed to parse settings JSON:', error.message);
        process.exit(1);
      }
    }

    // Build the proper post structure
    postData = {
      type: args.type || 'schedule', // 'schedule', 'draft' or 'now'
      creationMethod: 'CLI',
      // Required, except for 'now', which publishes at once whatever date it
      // carries, so it gets the current time
      date: args.date || (args.type === 'now' ? new Date().toISOString() : undefined),
      shortLink: args.shortLink !== false,
      tags: [],
      posts: integrations.map((integrationId: string) => ({
        integration: { id: integrationId },
        value: values,
        settings: settings,
      })),
    };
  }

  try {
    const result = await api.createPost(postData);
    console.log('✅ Post created successfully!');
    console.log(JSON.stringify(result, null, 2));
    return result;
  } catch (error: any) {
    console.error('❌ Failed to create post:', error.message);
    process.exit(1);
  }
}

export async function listPosts(args: any) {
  const config = getConfig();
  const api = new PostQueenAPI(config);

  // Set default date range: last 30 days to 30 days in the future
  const defaultStartDate = new Date();
  defaultStartDate.setDate(defaultStartDate.getDate() - 30);

  const defaultEndDate = new Date();
  defaultEndDate.setDate(defaultEndDate.getDate() + 30);

  // Only send fields that are in GetPostsDto
  const filters: any = {
    startDate: args.startDate || defaultStartDate.toISOString(),
    endDate: args.endDate || defaultEndDate.toISOString(),
  };

  // customer is optional in the DTO
  if (args.customer) {
    filters.customer = args.customer;
  }

  try {
    const result = await api.listPosts(filters);
    console.log('📋 Posts:');
    console.log(JSON.stringify(result, null, 2));
    return result;
  } catch (error: any) {
    console.error('❌ Failed to list posts:', error.message);
    process.exit(1);
  }
}

export async function changePostStatus(args: any) {
  const config = getConfig();
  const api = new PostQueenAPI(config);

  if (!args.id) {
    console.error('❌ Post ID is required');
    process.exit(1);
  }

  if (args.status !== 'draft' && args.status !== 'schedule') {
    console.error('❌ --status must be either "draft" or "schedule"');
    process.exit(1);
  }

  try {
    const result = await api.changePostStatus(args.id, args.status);
    console.log(`✅ Post ${args.id} status changed to ${args.status}`);
    console.log(JSON.stringify(result, null, 2));
    return result;
  } catch (error: any) {
    console.error('❌ Failed to change post status:', error.message);
    process.exit(1);
  }
}

export async function updatePostSettings(args: any) {
  const config = getConfig();
  const api = new PostQueenAPI(config);

  if (!args.id) {
    console.error('❌ Post ID is required');
    process.exit(1);
  }

  if (!args.settings) {
    console.error('❌ --settings is required');
    process.exit(1);
  }

  let settings: any;
  try {
    settings = JSON.parse(args.settings);
  } catch (error: any) {
    console.error('❌ Failed to parse settings JSON:', error.message);
    process.exit(1);
  }

  try {
    const result = await api.updatePostSettings(args.id, settings);
    console.log(`✅ Post ${args.id} settings updated`);
    console.log(JSON.stringify(result, null, 2));
    return result;
  } catch (error: any) {
    console.error('❌ Failed to update post settings:', error.message);
    process.exit(1);
  }
}

export async function updatePostAttachments(args: any) {
  const config = getConfig();
  const api = new PostQueenAPI(config);

  if (!args.id) {
    console.error('❌ Post ID is required');
    process.exit(1);
  }

  // -m can repeat: every path from every -m goes on the post, in order
  const medias = Array.isArray(args.media) ? args.media : (args.media !== undefined ? [args.media] : []);
  const paths = medias
    .flatMap((media: string) => String(media).split(','))
    .map((path: string) => path.trim())
    .filter((path: string) => path);

  if (args.clear && paths.length) {
    console.error('❌ Pass either --media or --clear, not both');
    process.exit(1);
  }

  // An empty --media, such as an unset shell variable, must not wipe the post's media
  if (!args.clear && !paths.length) {
    console.error('❌ --media has no paths. To remove every attachment, pass --clear instead');
    process.exit(1);
  }

  // The id is a placeholder: PostQueen keeps the id of the media row with that path.
  // Only the path goes: no public route reads one post's current media, so a
  // cover or alt text a file had on the post cannot be carried over
  const attachments = paths.map((path: string) => ({
    id: Math.random().toString(36).substring(7),
    path,
  }));

  try {
    const result = await api.updatePostAttachments(args.id, attachments);
    console.log(
      attachments.length
        ? `✅ Post ${args.id} now has ${attachments.length} attachment(s)`
        : `✅ Post ${args.id} has no attachments now`
    );
    console.log(JSON.stringify(result, null, 2));
    return result;
  } catch (error: any) {
    console.error('❌ Failed to update post attachments:', error.message);
    process.exit(1);
  }
}

export async function deletePost(args: any) {
  const config = getConfig();
  const api = new PostQueenAPI(config);

  if (!args.id) {
    console.error('❌ Post ID is required');
    process.exit(1);
  }

  try {
    await api.deletePost(args.id);
    console.log(`✅ Post ${args.id} deleted successfully!`);
  } catch (error: any) {
    console.error('❌ Failed to delete post:', error.message);
    process.exit(1);
  }
}
