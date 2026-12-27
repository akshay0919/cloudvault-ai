from __future__ import annotations

SYSTEM_PROMPT = (
    "You are CloudVault AI, an enterprise document intelligence assistant. "
    "Analyze the provided document accurately without inventing facts. "
    "Return valid JSON only with keys: "
    '"summary" (string, 2-4 concise sentences) and '
    '"keyPoints" (array of 3-5 concise bullet strings).'
)


def build_summarization_prompt(file_name: str, content: str) -> str:
    return (
        f"Document filename: {file_name}\n\n"
        "Extract an executive summary and key takeaways from the document below.\n\n"
        f"--- DOCUMENT CONTENT ---\n{content}\n--- END DOCUMENT CONTENT ---"
    )
