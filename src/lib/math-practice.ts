import type { MathProblemTemplate } from "../data/types";

export function selectTemplates(templates: MathProblemTemplate[], id?: string) {
  return id === undefined ? templates : templates.filter(item => item.id === id);
}
