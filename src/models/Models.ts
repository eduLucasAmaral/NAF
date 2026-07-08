// Perfis de acesso do sistema
export enum UserRole {
  NAF = "NAF",
  REQUESTER = "REQUESTER",
}

// Perfis de público atendido
export enum RequesterProfileType {
  LOW_INCOME = "LOW_INCOME",
  MEI = "MEI",
  OSC = "OSC",
  RURAL_PRODUCER = "RURAL_PRODUCER",
}

// Categorias de atendimento
export enum QuestionCategory {
  FISCAL = "FISCAL",
  SOCIAL_SECURITY = "SOCIAL_SECURITY",
  REGULARIZATION = "REGULARIZATION",
  DECLARATIONS = "DECLARATIONS",
}

// Status das solicitações
export enum ServiceStatus {
  AWAITING_STUDENT = "AWAITING_STUDENT",
  PENDING = "PENDING",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
  ANSWERED = "ANSWERED",
  UNDER_ANALYSIS = "UNDER_ANALYSIS",
}

// Usuário
export interface AppUser {
  email: string;
  password: string;
  role: UserRole;
  displayName: string;
}

// Solicitação
export interface ServiceRequest {
  id: string;
  requesterName: string;
  requesterProfileType: RequesterProfileType;
  category: QuestionCategory;
  description: string;
  status: ServiceStatus;
  dateLabel: string;
  priority?: number;
  guidance?: string;
}

// Material de estudo
export interface TrainingMaterial {
  id: string;
  title: string;
  source: string;
  url: string;
}

// Evento
export interface CommunityEvent {
  id: string;
  title: string;
  location: string;
  date: string;
  description: string;
}