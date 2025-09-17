import React from "react";
import "../assets/TodoFilter.css";

interface TodoFilterProps {
  currentFilter: "all" | "completed" | "active";
  onSetFilter: (filter: "all" | "completed" | "active") => void;
}

const TodoFilter: React.FC<TodoFilterProps> = ({
  currentFilter,
  onSetFilter,
}) => {
  return (
    <div className="todo-filter">
      <button
        onClick={() => onSetFilter("all")}
        className={currentFilter === "all" ? "active" : ""}
      >
        Tất cả
      </button>
      <button
        onClick={() => onSetFilter("completed")}
        className={currentFilter === "completed" ? "active" : ""}
      >
        Hoàn thành
      </button>
      <button
        onClick={() => onSetFilter("active")}
        className={currentFilter === "active" ? "active" : ""}
      >
        Đang thực hiện
      </button>
    </div>
  );
};

export default TodoFilter;
