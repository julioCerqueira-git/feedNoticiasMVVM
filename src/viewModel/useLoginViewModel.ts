import { useState } from "react";

type User = {
  uID: string;
  userName: string;
};

export function useLoginViewModel() {
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin(email: string, password: string) {
    setLoading(true);
    setError(null);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (email !== "user@example.com" || password !== "password") {
        throw new Error("Credenciais inválidas");
      }

      const user: User = { uID: "123", userName: "user123" };
      setUserId(user.uID);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return { userId, loading, error, handleLogin };
}
