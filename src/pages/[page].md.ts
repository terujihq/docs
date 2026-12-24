import type { APIRoute, GetStaticPaths } from 'astro'
import { getCollection } from 'astro:content'

export const getStaticPaths: GetStaticPaths = async () =>
  (await getCollection('docs', ({ id }) => id !== '404')).map((page) => ({ params: { page: page.id }, props: page }))

/** Each page as plain Markdown, for "Copy page" and for agents. Pictures are left out, because the text says the same. */
export const GET: APIRoute = ({ props: { data, body }, site }) => {
  const text = body
    .replace(/^import .*\n/gm, '')
    .replace(/^<\w+ \/>\n/gm, '')
    .replaceAll('](/docs/', `](${site}docs/`)
    .trim()
  return new Response(`# ${data.title}\n\n${data.description}\n\n${text}\n`.replace(/\n{3,}/g, '\n\n'))
}
