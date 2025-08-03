import {getBlogPostList} from "@/helpers/file-helpers";
export async function GET() {
	const postList = await getBlogPostList();
	const items = postList.map((post) => {
		return `
			<item>
				<title>${post.title}</title>
				<link>https://nextjs.org/docs/${post.slug}</link>
				<description>${post.abstract}</description>
				<pubDate>${new Date(post.publishedOn).toUTCString()}</pubDate>
			</item>`;
	}).join('');
	return new Response(
	`<?xml version="1.0" encoding="UTF-8" ?>
		<rss version="2.0">
			${items}
		</rss>`, {
			headers: {
				'Content-Type': 'application/rss+xml; charset=utf-8',
			},
		}
	)
}
