import { Stage, Layer, Rect } from "react-konva";
import { useRef, useState } from "react";
import { useAnnotationStore } from "../store/annotationStore";
import { useToolStore } from "../store/toolStore";

export default function AnnotationCanvas() {
  const {
  rectangles,
  addRectangle,
  updateRectangle,
  selectedId,
  selectRectangle,
} = useAnnotationStore();
  const { tool } = useToolStore();

  const [drawing, setDrawing] = useState(false);

  const startPos = useRef({ x: 0, y: 0 });

  const [preview, setPreview] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });

  const handleMouseDown = (e: any) => {
    if (tool !== "rectangle") return;

    const pos = e.target.getStage().getPointerPosition();

    if (!pos) return;

    setDrawing(true);

    startPos.current = pos;

    setPreview({
      x: pos.x,
      y: pos.y,
      width: 0,
      height: 0,
    });
  };

  const handleMouseMove = (e: any) => {
    if (!drawing) return;

    const pos = e.target.getStage().getPointerPosition();

    if (!pos) return;

    setPreview({
      x: startPos.current.x,
      y: startPos.current.y,
      width: pos.x - startPos.current.x,
      height: pos.y - startPos.current.y,
    });
  };

  const handleMouseUp = () => {
    if (!drawing) return;

    setDrawing(false);

    addRectangle({
      id: Date.now().toString(),
      x: preview.x,
      y: preview.y,
      width: preview.width,
      height: preview.height,
    });

    setPreview({
      x: 0,
      y: 0,
      width: 0,
      height: 0,
    });
  };

  return (
    <Stage
      width={600}
      height={800}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 10,
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      <Layer>
        {rectangles.map((rect) => (
  <Rect
    key={rect.id}
    x={rect.x}
    y={rect.y}
    width={rect.width}
    height={rect.height}
    stroke={
      selectedId === rect.id
        ? "#22c55e"
        : "#2563eb"
    }
    fill="rgba(37,99,235,0.12)"
    strokeWidth={2}
    draggable
    onClick={() => selectRectangle(rect.id)}
    onTap={() => selectRectangle(rect.id)}
    onDragEnd={(e) =>
      updateRectangle(
        rect.id,
        e.target.x(),
        e.target.y()
      )
    }
  />
))}

        {drawing && (
          <Rect
            x={preview.x}
            y={preview.y}
            width={preview.width}
            height={preview.height}
            stroke="blue"
            dash={[8, 4]}
          />
        )}
      </Layer>
    </Stage>
  );
}