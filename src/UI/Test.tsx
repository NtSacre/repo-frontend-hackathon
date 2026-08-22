import { usePublication } from "./Hooks/usePublication";

export default function Test() {
  const {
    titre,
    setTitre,
    contenu,
    setContenu,
    images,
    handleImageChange,
    publier,
    loading,
    error,
    success,
  } = usePublication();

  return (
    <div className="p-4 space-y-4 text-gray-800 dark:text-gray-100">
      <h2 className="text-xl font-semibold">Publier une annonce</h2>

      <input
        type="text"
        placeholder="Titre"
        value={titre}
        onChange={(e) => setTitre(e.target.value)}
        className="w-full p-2 rounded border dark:bg-gray-900 dark:border-gray-700"
      />

      <textarea
        placeholder="Contenu"
        value={contenu}
        onChange={(e) => setContenu(e.target.value)}
        rows={4}
        className="w-full p-2 rounded border dark:bg-gray-900 dark:border-gray-700"
      />

      {/* Images */}
      <div className="grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <label
            key={i}
            className="h-24 border rounded flex items-center justify-center
            cursor-pointer bg-gray-100 dark:bg-gray-800 dark:border-gray-700"
          >
            {images[i] ? (
              <img
                src={URL.createObjectURL(images[i]!)}
                alt={`preview-${i}`}
                className="object-cover h-full w-full rounded"
              />
            ) : (
              <span className="text-sm text-gray-500">Image {i + 1}</span>
            )}

            <input
              type="file"
              accept="image/*"
              hidden
              onChange={(e) =>
                handleImageChange(i, e.target.files?.[0] || null)
              }
            />
          </label>
        ))}
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}
      {success && (
        <p className="text-green-500 text-sm">
          Annonce publiée 
        </p>
      )}

      <button
        onClick={publier}
        disabled={loading}
        className="w-full py-2 rounded bg-blue-600 text-white
        hover:bg-blue-700 transition disabled:opacity-50"
      >
        {loading ? "Publication..." : "Publier"}
      </button>
    </div>
  );
}