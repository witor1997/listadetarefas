import { useState, useEffect } from "react";

/**
 * Hook customizado para requisições HTTP
 * @param {string} url - URL para fazer a requisição
 * @param {object} options - Opções do fetch (método, headers, body, etc)
 * @returns {object} - { data, loading, error }
 */
export function useFetch(url, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) {
      setLoading(false);
      return;
    }

    const abortController = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(url, {
          ...options,
          signal: abortController.signal,
        });

        if (!response.ok) {
          throw new Error(`Erro ${response.status}: ${response.statusText}`);
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Cleanup: cancela a requisição se o componente desmontar
    return () => abortController.abort();
  }, [url, options]);

  return { data, loading, error };
}

export default useFetch;
