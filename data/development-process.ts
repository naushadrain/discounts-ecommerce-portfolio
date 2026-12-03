export const lifecycle = [
  ["Discovery and consultation","Follow a real workflow with its owner. Identify users, pain points, existing systems and the outcome that would justify the project.","Discovery notes, objectives and preliminary scope"],
  ["Requirements and planning","Map roles, functional and operational requirements, priorities, risks and acceptance criteria. Identify decisions that affect estimates.","Prioritized backlog, scope and estimated roadmap"],
  ["Software architecture","Define module ownership, data models, interfaces, security boundaries and deployment constraints.","System diagram, data model and API contracts"],
  ["UI/UX design","Map user journeys, prototype the difficult interactions and review responsive layouts with representative users.","Wireframes, prototype and reusable design components"],
  ["Software development","Build vertical slices of interface, business logic and persistence. Review code and demonstrate each agreed increment.","Working increments, source code and technical notes"],
  ["Quality assurance","Exercise the acceptance scenarios, permissions, integrations and failure paths. Record defects and retest fixes.","Test evidence and release readiness assessment"],
  ["Deployment and launch","Rehearse migration and rollback, confirm environment settings, verify the release and transfer operating knowledge.","Release record, deployment guide and handover materials"],
  ["Maintenance and continuous improvement","Use feedback and operating signals to prioritize fixes, updates and improvements within the support agreement.","Maintenance records and improvement backlog"],
] as const;
export const agile = ["Plan","Design","Develop","Test","Review","Improve"];
export const pipeline = ["Feature branch","Commit to Git","Pull request","Lint","Type checks","Automated tests","Production build","Staging","Release approval","Production deployment","Monitoring and feedback"];
