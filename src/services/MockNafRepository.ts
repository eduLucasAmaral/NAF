import {
  AppUser,
  CommunityEvent,
  QuestionCategory,
  RequesterProfileType,
  ServiceRequest,
  ServiceStatus,
  TrainingMaterial,
  UserRole,
} from "../models/Models";

export class MockNafRepository {
  private users: AppUser[] = [
    {
      email: "estudante.naf@edu.univali.br",
      password: "naf123",
      role: UserRole.NAF,
      displayName: "Aluno NAF UNIVALI",
    },
    {
      email: "mei.silva@email.com",
      password: "mei123",
      role: UserRole.REQUESTER,
      displayName: "Joao da Silva - MEI",
    },
  ];

  autenticar(email: string, password: string): AppUser | undefined {
    return this.users.find(
      (user) =>
        user.email.toLowerCase() === email.trim().toLowerCase() &&
        user.password === password
    );
  }

  criarContaFicticia(email: string, password: string): AppUser {
    const normalizedEmail = email.trim();

    const existing = this.users.find(
      (user) =>
        user.email.toLowerCase() === normalizedEmail.toLowerCase()
    );

    if (existing) return existing;

    const displayName =
      normalizedEmail.split("@")[0].charAt(0).toUpperCase() +
      normalizedEmail.split("@")[0].slice(1);

    const account: AppUser = {
      email: normalizedEmail,
      password,
      role: normalizedEmail.toLowerCase().endsWith("@edu.univali.br")
        ? UserRole.NAF
        : UserRole.REQUESTER,
      displayName: `${displayName} (Conta Fictícia)`,
    };

    this.users.push(account);

    return account;
  }

  filaNaf(): ServiceRequest[] {
    return [
      {
        id: "REQ-001",
        requesterName: "Maria Oliveira",
        requesterProfileType: RequesterProfileType.LOW_INCOME,
        category: QuestionCategory.REGULARIZATION,
        description:
          "Preciso regularizar meu CPF para conseguir emprego formal.",
        status: ServiceStatus.AWAITING_STUDENT,
        dateLabel: "20/06/2026",
        priority: 1,
      },
      {
        id: "REQ-002",
        requesterName: "Cooperativa Esperanca",
        requesterProfileType: RequesterProfileType.OSC,
        category: QuestionCategory.DECLARATIONS,
        description:
          "Temos dúvidas sobre declarações obrigatórias da organização.",
        status: ServiceStatus.AWAITING_STUDENT,
        dateLabel: "19/06/2026",
        priority: 2,
      },
      {
        id: "REQ-003",
        requesterName: "Jose Batista",
        requesterProfileType: RequesterProfileType.RURAL_PRODUCER,
        category: QuestionCategory.FISCAL,
        description:
          "Quero orientação sobre nota fiscal para venda de produção local.",
        status: ServiceStatus.AWAITING_STUDENT,
        dateLabel: "18/06/2026",
        priority: 3,
      },
    ];
  }

  historicoSolicitante(): ServiceRequest[] {
    return [
      {
        id: "MEI-101",
        requesterName: "Joao da Silva",
        requesterProfileType: RequesterProfileType.MEI,
        category: QuestionCategory.DECLARATIONS,
        description:
          "Dúvida sobre Declaração Anual do MEI DASN-SIMEI.",
        status: ServiceStatus.ANSWERED,
        dateLabel: "14/06/2026",
        guidance:
          "Acesse o Portal do Simples Nacional e preencha a DASN até 31/05.",
      },
      {
        id: "MEI-102",
        requesterName: "Joao da Silva",
        requesterProfileType: RequesterProfileType.MEI,
        category: QuestionCategory.FISCAL,
        description:
          "Como emitir Nota Fiscal para serviço prestado?",
        status: ServiceStatus.UNDER_ANALYSIS,
        dateLabel: "18/06/2026",
        guidance:
          "Seu atendimento está em análise por um aluno do NAF supervisionado.",
      },
    ];
  }

  materiaisCapacitacao(): TrainingMaterial[] {
    return [
      {
        id: "CAP-1",
        title: "Educação Fiscal para Extensão",
        source: "Receita Federal",
        url: "https://www.gov.br/receitafederal/pt-br",
      },
      {
        id: "CAP-2",
        title: "Trilha Sebrae para MEI",
        source: "Sebrae",
        url: "https://www.sebrae.com.br",
      },
    ];
  }

  eventosComunitarios(): CommunityEvent[] {
    return [
      {
        id: "EVT-1",
        title: "Balcão da Cidadania - Bairro São Vicente",
        location: "Praça Central",
        date: "25/06/2026",
        description:
          "Atendimento itinerante sobre CPF, MEI e orientações fiscais básicas.",
      },
      {
        id: "EVT-2",
        title: "Mutirão NAF UNIVALI",
        location: "Campus Itajaí",
        date: "02/07/2026",
        description:
          "Ação de apoio para declarações e regularizações com equipe extensionista.",
      },
    ];
  }
}