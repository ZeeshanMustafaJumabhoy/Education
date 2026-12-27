#!/usr/bin/env python3
"""PreToolUse guard: block destructive commands and hard-coded secrets.

Exit 2 blocks the tool call and shows stderr to Claude. It is a safety net
for common mistakes, not a sandbox.
"""
import json
import re
import sys

COMMAND_RULES = [
    (r"\brm\s+(-\S*\s+)*(-[a-z]*r[a-z]*f|-[a-z]*f[a-z]*r|-r\s+-f|-f\s+-r|--recursive)", "recursive delete"),
    (r"\bgit\s+push\b[^;&|]*\s(--force\b|--force-with-lease\b|-f\b)", "force push"),
    (r"\bgit\s+(reset\s+--hard|clean\s+-[a-z]*f)", "discards uncommitted work"),
    (r"\b(drop\s+(table|database|schema)|truncate\s+table)\b", "destructive SQL"),
    (r"\bdelete\s+from\s+[\w.\"`]+\s*(;|[\"']|$)", "DELETE without WHERE"),
    (r"\b(prisma\s+(migrate\s+reset|db\s+push\b.*--force-reset)|db:(drop|reset))", "database reset"),
    (r"(^|[;&|]\s*)(cat|less|head|tail|grep|source|cp|mv)\b[^;&|]*(^|[\s/])\.env(?!\.example)(\.\w+)?(\s|$)", "reads or copies a .env file"),
]

SECRET_RULES = [
    (r"-----BEGIN [A-Z ]*PRIVATE KEY-----", "private key"),
    (r"\bAKIA[0-9A-Z]{16}\b", "AWS access key"),
    (r"\bgh[pousr]_[A-Za-z0-9]{36,}\b", "GitHub token"),
    (r"\bsk-(ant-|proj-)?[A-Za-z0-9_-]{32,}", "API secret key"),
    (r"\bAIza[0-9A-Za-z_-]{35}\b", "Google API key"),
    (r"\b(sk|rk)_live_[0-9a-zA-Z]{20,}", "live payment key"),
]


def check(tool: str, args: dict) -> str | None:
    if tool == "Bash":
        command = args.get("command", "")
        for pattern, reason in COMMAND_RULES:
            if re.search(pattern, command, re.IGNORECASE):
                return reason
        text = command
    else:
        parts = [args.get("content", ""), args.get("new_string", ""), args.get("new_source", "")]
        parts += [edit.get("new_string", "") for edit in args.get("edits", [])]
        text = "\n".join(parts)
    for pattern, reason in SECRET_RULES:
        if re.search(pattern, text):
            return f"hard-coded {reason}; keep it in .env"
    return None


def main() -> None:
    try:
        payload = json.load(sys.stdin)
        reason = check(payload.get("tool_name", ""), payload.get("tool_input", {}))
    except Exception as error:  # fail closed
        print(f"guard.py could not check this call: {error}", file=sys.stderr)
        sys.exit(2)
    if reason:
        print(f"Blocked by project guard: {reason}. Ask the user if this is really needed.", file=sys.stderr)
        sys.exit(2)


if __name__ == "__main__":
    main()
