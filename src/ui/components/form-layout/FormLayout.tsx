import React from "react";

interface FormLayoutProps {
  title: string;
  children: React.ReactNode;
}

export default function FormLayout({ title, children }: FormLayoutProps) {
  return (
    <div className="form-container">
      <h2 className="form-title">{title}</h2>
      <div className="form-body">{children}</div>
    </div>
  );
}
