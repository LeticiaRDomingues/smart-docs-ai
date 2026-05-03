'use client'
import NoteForm from "@/components/NoteForm"

export default function Home() {
  return (
    <div>
      <h1>Smart Docs AI</h1>
      <NoteForm
        mode="create"
        onSubmit={(title, content) => {
          console.log("Salvar:", { title, content });
        }}
        onCancel={() => {
          console.log("Cancelou");
        }}
      />
    </div>
  );

}