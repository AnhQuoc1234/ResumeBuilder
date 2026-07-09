"""LangGraph scoring pipeline (Feature 3, FR-3.2–3.4).

Three agents wired as a graph:
  Agent 1  Role Analyzer      Bedrock Nova Lite -> key requirements for the role (FR-3.2)
  Agent 2  Keyword Extractor  Bedrock Nova Lite -> structured keyword list (FR-3.3)
  Agent 3  Scorer             deterministic, NO LLM -> match resume vs keywords (FR-3.4)

Agent 3 is intentionally LLM-free so the score is explainable and reproducible
(NFR-6). Only Agents 1 and 2 need bedrock:InvokeModel.
"""

from __future__ import annotations

# from langgraph.graph import StateGraph


def build_scoring_graph():
    """Construct and compile the StateGraph for a scoring run."""
    raise NotImplementedError("Phase 4: define nodes + edges for the 3 agents")


def role_analyzer(state: dict) -> dict:
    """Agent 1 (Nova Lite): derive key requirements for the selected role."""
    raise NotImplementedError


def keyword_extractor(state: dict) -> dict:
    """Agent 2 (Nova Lite): distill requirements into a structured keyword list."""
    raise NotImplementedError


def scorer(state: dict) -> dict:
    """Agent 3 (deterministic, no LLM): match resume content against keywords.

    Returns a numeric score + matched/missing breakdown (FR-3.5, NFR-6).
    """
    raise NotImplementedError
