import { useEffect, useState } from "react";
import { AlertTriangle, Clock3 } from "lucide-react";

const API_URL = "http://localhost:3001";

export default function Logs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  async function chargerLogs() {
    try {
      const res = await fetch(`${API_URL}/logs`);
      const data = await res.json();
      setLogs(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    chargerLogs();

    const interval = setInterval(chargerLogs, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">

      <div className="rounded-2xl bg-[#ff7900] p-6 text-white shadow-lg">
        <h1 className="text-2xl font-bold">
          Journaux des erreurs
        </h1>

        <p className="mt-2 text-white/80">
          Les erreurs du serveur sont enregistrées automatiquement.
        </p>
      </div>

      {loading && (
        <div className="rounded-2xl bg-white p-10 text-center shadow">
          Chargement...
        </div>
      )}

      {!loading && logs.length === 0 && (
        <div className="rounded-2xl bg-white p-10 text-center shadow">
           Aucun log enregistré.
        </div>
      )}

<div className="mx-auto w-full max-w-7xl space-y-6">
          {logs.map((log: any) => (
          <div
            key={log.id}
            className="rounded-2xl border border-orange-200 bg-white shadow-sm transition hover:shadow-lg"
          >
            <div className="flex items-center justify-between border-b bg-orange-50 px-6 py-4">

              <div className="flex items-center gap-3">
                <div className="rounded-full bg-[#ff7900] p-3 text-white">
                  <AlertTriangle size={20} />
                </div>

                <div>
                  <h2 className="font-semibold">
                    Erreur serveur
                  </h2>

                  <p className="text-sm text-gray-500">
                    ID : {log.id}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-gray-500">

                <Clock3 size={17} />

                <span className="text-sm">
                  {new Date(log.createdAt).toLocaleString()}
                </span>

              </div>

            </div>

            <pre className="overflow-auto whitespace-pre-wrap break-words bg-gray-950 p-6 text-sm text-green-400">
{log.contenu}
            </pre>

          </div>
        ))}

      </div>

    </div>
  );
}