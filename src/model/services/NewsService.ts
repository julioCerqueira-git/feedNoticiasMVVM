import { Article } from "../entities/Article";

export default class NewsService {
  private API_KEY = "d0133dbf536949d6bd7f88fd87fafcc6";
  private BASE_URL = "https://newsapi.org/v2/everything";

  async getNews(query: string): Promise<Article[]> {
    try {
      const response = await fetch(
        `${this.BASE_URL}?q=${query}&language=pt&apiKey=${this.API_KEY}`
      );
      const data = await response.json();

      if (data.status != "ok") throw new Error("Erro ao buscar notícias");

      return data.articles as Article[];
      
    } catch (error) {
      console.error(error);
      throw new Error("Falha na conexão com o servidor");
    }
  }
}
