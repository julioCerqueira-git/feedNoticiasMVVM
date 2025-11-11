import { useState, useEffect } from "react";

import NewsService from "../model/services/NewsService";
import { Article } from "../model/entities/Article";

export function useNewsViewModel() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("tecnologia");

  const service = new NewsService();

  async function fetchNews() {
    setLoading(true);
    setError(null);

    try {
      const data = await service.getNews(query);
      setArticles(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchNews();
  }, []);

  return {
    articles,
    loading,
    error,
    query,
    setQuery,
    fetchNews,
  };
}
