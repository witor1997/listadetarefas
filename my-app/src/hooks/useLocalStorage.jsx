import { useState, useEffect } from "react";

/**
 * Hook customizado para sincronizar estado com localStorage
 * @param {string} key - Chave do localStorage
 * @param {*} initialValue - Valor inicial se a chave não existir
 * @returns {[*, Function]} - Valor e função para atualizar
 */
export function useLocalStorage(key, initialValue) {
  // Estado para armazenar o valor
  // Função para "lazy-load" do localStorage
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // Tenta obter do localStorage
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Erro ao ler localStorage (${key}):`, error);
      return initialValue;
    }
  });

  // Função para atualizar o valor e sincronizar com localStorage
  const setValue = (value) => {
    try {
      // Permite função callback como em useState
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Erro ao salvar localStorage (${key}):`, error);
    }
  };

  return [storedValue, setValue];
}

export default useLocalStorage;
