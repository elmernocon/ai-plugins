#!/usr/bin/env python3
"""UserPromptSubmit hook: deterministically detect trailing/standalone >code steering
tokens and inject a reminder so the steer skill fires reliably.

Prints nothing (and exits 0) when no codes are present, so normal prompts pay no cost.
"""
import json
import re
import sys

# One or more >code tokens at the very end of the message, each preceded by
# whitespace or start-of-string. ">" must be immediately followed by a letter, which
# excludes shell redirects ("ls > out"), blockquotes ("> text"), and comparisons.
TRAILING_CODES = re.compile(r"(?:^|\s)(>[A-Za-z][\w-]*(?:\s+>[A-Za-z][\w-]*)*)\s*$")


def main() -> None:
    try:
        data = json.load(sys.stdin)
    except (json.JSONDecodeError, ValueError):
        return
    prompt = data.get("prompt") or data.get("user_prompt") or ""
    match = TRAILING_CODES.search(prompt)
    if not match:
        return
    codes = re.findall(r">[A-Za-z][\w-]*", match.group(1))
    print(
        "Steering code(s) detected: {codes}. Apply the steer skill (steer:steer): answer the "
        "underlying request modified per the codes, then close with a one-line-per-code report "
        "of what each code actually changed, citing something visible in the answer. Restate a "
        "code up front only if it is inferred, ambiguous, or conflicting. Skip the report when "
        "the answer is short or an override is the whole response. If the skill body is not in "
        "context, invoke it first; if unavailable, infer each code's directive from its "
        "words.".format(codes=" ".join(codes))
    )


if __name__ == "__main__":
    main()
