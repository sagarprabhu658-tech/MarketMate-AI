import os


class AIServiceError(RuntimeError):
    """Raised when a configured AI provider cannot fulfill a request."""


def generate_text(prompt, demo_text):
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        return {
            "text": demo_text,
            "mode": "demo",
            "notice": "Demo mode: configure GEMINI_API_KEY to generate this with Gemini.",
        }

    try:
        from google import genai

        client = genai.Client(api_key=api_key)
        result = client.models.generate_content(
            model=os.getenv("GEMINI_MODEL", "gemini-2.0-flash"),
            contents=prompt,
        )
        text = (result.text or "").strip()
        if not text:
            raise AIServiceError("Gemini returned an empty response. Please try again.")
        return {"text": text, "mode": "gemini"}
    except AIServiceError:
        raise
    except Exception as exc:
        raise AIServiceError(
            "Gemini is currently unavailable. Check your API configuration and try again."
        ) from exc
