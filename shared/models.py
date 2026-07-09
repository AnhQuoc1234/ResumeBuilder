"""Structured document models (Section 3).

Stored as native DynamoDB maps/lists so individual fields update in place
(FR-1.7). These dataclasses are the single source of truth for the shape the
parser writes, the CRUD Lambda edits, and the renderer reads.
"""

from __future__ import annotations

from dataclasses import dataclass, field


@dataclass
class Contact:
    name: str = ""
    email: str = ""
    phone: str = ""
    location: str = ""
    links: list[str] = field(default_factory=list)


@dataclass
class Experience:
    company: str = ""
    title: str = ""
    start: str = ""
    end: str = ""
    bullets: list[str] = field(default_factory=list)


@dataclass
class Education:
    school: str = ""
    degree: str = ""
    start: str = ""
    end: str = ""


@dataclass
class Resume:
    resume_id: str
    contact: Contact = field(default_factory=Contact)
    summary: str = ""
    skills: list[str] = field(default_factory=list)
    experience: list[Experience] = field(default_factory=list)
    education: list[Education] = field(default_factory=list)
    # Set only when a public link is generated (FR-1.9); unguessable UUIDv4.
    share_slug: str | None = None
