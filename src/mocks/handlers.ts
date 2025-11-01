// path: src/mocks/handlers.ts
import { http, HttpResponse } from 'msw';
import type { Article, DraftArticle } from '@/types/article';
import type { Deploy } from '@/types/deploy';

const articles: Article[] = Array.from({ length: 15 }, (_, i) => ({
  id: `pub-article-${i + 1}`,
  title: `公開記事タイトル ${i + 1}`,
  status: 'published',
  date: new Date(2024, 3, i + 1).toISOString().split('T')[0],
  category: i % 3 === 0 ? 'お知らせ' : i % 3 === 1 ? 'イベント' : '研究成果',
  summary: `これは公開記事${i + 1}の概要です。`,
  content: `<p>これは公開記事${i + 1}の本文です。</p>`,
  updatedAt: new Date(2024, 3, i + 1, 10, 30).toISOString(),
  owner: { id: `user-${i % 2}`, name: i % 2 === 0 ? '山田 太郎' : '鈴木 花子' },
}));

const drafts: DraftArticle[] = Array.from({ length: 7 }, (_, i) => ({
  id: `draft-article-${i + 1}`,
  title: `下書き記事タイトル ${i + 1}`,
  status: 'draft',
  date: new Date(2024, 4, i + 1).toISOString().split('T')[0],
  category: 'お知らせ',
  summary: `これは下書き記事${i + 1}の概要です。`,
  content: `<p>これは下書き記事${i + 1}の本文です。</p>`,
  updatedAt: new Date(2024, 4, i + 5, 15, 30).toISOString(),
  owner: { id: 'user-123', name: '山田 太郎' },
}));

const deploys: Deploy[] = [
  { buildId: 'bld_a1b2c3d4', status: 'succeeded', executedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
  { buildId: 'bld_e5f6g7h8', status: 'failed', executedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() },
  { buildId: 'bld_i9j0k1l2', status: 'running', executedAt: new Date(Date.now() - 25 * 60 * 60 * 1000).toISOString() },
  { buildId: 'bld_m3n4o5p6', status: 'queued', executedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
];


export const handlers = [
  // Mock for getting articles (published or drafts)
  http.get('/api/v1/articles', ({ request }) => {
    const url = new URL(request.url);
    const status = url.searchParams.get('status');
    const data = status === 'draft' ? drafts : articles;
    return HttpResponse.json({
      data,
      totalPages: 1,
      currentPage: 1,
    });
  }),

  // Mock for getting a single article
  http.get('/api/v1/articles/:id', ({ params }) => {
    const { id } = params;
    const article = [...articles, ...drafts].find(a => a.id === id);
    if (article) {
      return HttpResponse.json(article);
    }
    return new HttpResponse(null, { status: 404 });
  }),

  // Mock for creating an article
  http.post('/api/v1/articles', async ({ request }) => {
    const newArticle = (await request.json()) as DraftArticle;
    newArticle.id = `draft-article-${drafts.length + 1}`;
    drafts.unshift(newArticle);
    return HttpResponse.json(newArticle, { status: 201 });
  }),

  // Mock for updating an article
  http.put('/api/v1/articles/:id', async ({ request, params }) => {
    const updatedArticle = (await request.json()) as Article;
    const index = articles.findIndex(a => a.id === params.id);
    if (index !== -1) {
      articles[index] = updatedArticle;
      return HttpResponse.json(updatedArticle);
    }
    const draftIndex = drafts.findIndex(a => a.id === params.id);
    if (draftIndex !== -1) {
        drafts[draftIndex] = updatedArticle as unknown as DraftArticle;
        return HttpResponse.json(updatedArticle);
    }
    return new HttpResponse(null, { status: 404 });
  }),

  // Mock for getting recent deploys
  http.get('/api/v1/deploys/recent', () => {
    return HttpResponse.json(deploys);
  }),

  // Mock for getting dashboard data
  http.get('/api/v1/dashboard', () => {
    return HttpResponse.json({
        myDrafts: drafts.slice(0, 5),
        deletableAssets: { count: 4 },
        recentDeploys: deploys
    })
  }),

  // Mock for presigned URL generation
  http.post('/api/v1/uploads/presign', async ({ request }) => {
    const { filename, contentType } = (await request.json()) as { filename: string; contentType: string };
    // In a real backend, you'd generate a presigned URL for S3.
    // Here, we simulate it by returning a mock URL and a final path.
    return HttpResponse.json({
        // This would be the presigned URL for the PUT request
        uploadUrl: `https://s3.mock.amazonaws.com/uploads/${filename}?presigned-signature=...`,
        // The final path to be stored in the article content
        finalPath: `/uploads/images/202401/${filename}`
    });
  }),
];
