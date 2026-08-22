import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { useState } from "react";

interface Props {
  images: string[];
  index: number;
  onClose: () => void;
}

export default function ImageViewer({ images, index, onClose }: Props) {
  const [current, setCurrent] = useState(index);
  const [zoom, setZoom] = useState(1);

  return (
    <div className="fixed inset-0 bg-black z-99 flex items-center justify-center">
      <button onClick={onClose} className="absolute z-50 top-4 right-4 text-blue-500">
        <X size={42} />
      </button>

      <img
        src={images[current]}
        style={{ transform: `scale(${zoom})` }}
        className="max-h-[90%] transition-transform"
      />

      <button
        onClick={() => setZoom((z) => (z < 2 ? z + 0.25 : 1))}
        className="absolute z-[100] bottom-6 left-1/2 transform -translate-x-1/2 text-blue-500 bg-black bg-opacity-50 rounded-full p-2"
      >
        <ZoomIn />
      </button>

      {current > 0 && (
        <button
          onClick={() => setCurrent(current - 1)}
          className="absolute left-4 text-blue-500"
        >
          <ChevronLeft size={42} />
        </button>
      )}

      {current < images.length - 1 && (
        <button
          onClick={() => setCurrent(current + 1)}
          className="absolute right-4 text-blue-500"
        >
          <ChevronRight size={42} />
        </button>
      )}
    </div>
  );
}