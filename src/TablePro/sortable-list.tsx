import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  defaultDropAnimationSideEffects,
  useSensor,
  useSensors,
  MouseSensor,
  closestCenter,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { DragEndEvent, UniqueIdentifier } from "@dnd-kit/core";
import { createPortal } from "react-dom";
import { arrayMove } from "./utils";
import { CSS } from "@dnd-kit/utilities";
import classnames from "classnames";
import { useToken } from "./utils";
import "./index.less";

function SortableItem(props: any) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: props.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  const color = useToken();

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {props.active ? (
        <div
          className="placeholder"
          style={{ border: `1px dashed ${color}` }}
        ></div>
      ) : (
        props.children
      )}
    </div>
  );
}

type Item = { id: UniqueIdentifier; [propName: string]: any };
export interface SortableListProps {
  className?: string;
  style?: React.CSSProperties;
  items: Item[];
  useDragOverlay?: boolean;
  itemRender: (item: Item, index) => React.ReactNode;
  onChange?: (items: Item[]) => unknown;
}

function SortableList(props: SortableListProps) {
  const {
    className,
    style,
    items,
    useDragOverlay = true,
    itemRender = () => undefined,
    onChange,
  } = props;
  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null);
  const activeIndex = activeId ? getIndex(activeId) : -1;

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 15,
      },
    })
  );

  function getIndex(id: UniqueIdentifier) {
    return items.findIndex((item) => item.id === id);
  }
  function onDragEnd(event: DragEndEvent) {
    const { over } = event;
    setActiveId(null);

    if (over) {
      const overIndex = getIndex(over.id);
      if (activeIndex !== overIndex) {
        const arr = arrayMove(items, activeIndex, overIndex);
        onChange?.(arr);
      }
    }
  }
  function onDragStart({ active }) {
    if (!active) {
      return;
    }
    setActiveId(active.id);
  }
  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragCancel={() => setActiveId(null)}
    >
      <div
        className={classnames("sortable-list-wrapper", className)}
        style={style}
      >
        <SortableContext items={items} strategy={verticalListSortingStrategy}>
          {items.map((item, index) => (
            <SortableItem
              key={item.id}
              id={item.id}
              active={item.id === activeId}
            >
              {itemRender(item, index)}
            </SortableItem>
          ))}
        </SortableContext>
      </div>
      {useDragOverlay
        ? createPortal(
            <DragOverlay
              dropAnimation={{
                sideEffects: defaultDropAnimationSideEffects({}),
              }}
              zIndex={1050}
            >
              {activeId ? itemRender(items[activeIndex], activeIndex) : null}
            </DragOverlay>,
            document.body
          )
        : null}
    </DndContext>
  );
}

export default SortableList;
