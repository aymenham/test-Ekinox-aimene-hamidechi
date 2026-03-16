import { useState, useEffect } from "react";
import { Saga } from "../types/index";
import { sagasApi } from "../api/sagas.api";

export function useSagas() {
  const [sagas, setSagas] = useState<Saga[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setLoading(true);
      setSagas(await sagasApi.getAll());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return { sagas, loading, reload: load };
}
