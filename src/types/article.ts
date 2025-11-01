// path: src/types/article.ts

import type { User } from './user';

export type ArticleStatus = 'published' | 'draft' | 'archived';

export interface Article {
  id: string;
  title: string;
  status: 'published' | 'archived';
  date: string; // ISO 8601 date string
  category: string;
  summary: string;
  content: string; // HTML content
  updatedAt: string; // ISO 8601 datetime string
  owner: Pick<User, 'id' | 'name'>;
}

// DraftArticle might have slightly different validation or optional fields
export interface DraftArticle extends Omit<Article, 'status'> {
  status: 'draft';
}

export interface ArticleFilters {
  keyword?: string;
  category?: string;
  year?: number;
  status: ArticleStatus;
}
