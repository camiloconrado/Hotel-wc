import React from "react";
import "@/styles/ui.css";

type Props = {
  title: string;
  descripcion?: string;
  cta?: string;
  onClick?: () => void;
  children?: React.ReactNode;
};

export function Card({ title, descripcion, cta, onClick, children }: Props) {
  return (
    <div className="card">
      <h4>{title}</h4>
      {descripcion && <p>{descripcion}</p>}
      {children}
      {cta && (
        <button className="btn" onClick={onClick}>
          {cta}
        </button>
      )}
    </div>
  );
}
