export interface TemplateType {
  id: string;
  name: string;
  Level: {
    name: string;
  };
  levelId: number;
  userId: string;
  firstDiscussionTime: number;
  presentationTime: number;
  secondDiscussionTime: number;
  commentaryTime: number;
  thirdDiscussionTime: number;
  responseTime: number;
  judgeQATime: number;
  createdAt: string;
  updatedAt: string;
}
export interface CaseType {
  id?: string;
  name?: string;
  question?: string;
  videoUrl?: string;
  caseBody?: string;
  CaseType?: CaseNameType;
  Level?: LevelType;
}
export interface CaseNameType {
  id?: string;
  name?: string;
}
export interface LevelType {
  id?: string;
  name?: string;
}

export interface HeatType {
  id?: string;
  heatNumber: number;
  winner?: string;
  Rounds: RoundType[];
  Results?: ResultType[];
  result?: ResultType;
}
export interface RoundType {
  id?: string;
  heatId?: string;
  caseId?: string;
  roundNumber?: number;
  stageNumber?: number;
  // Case?: CaseType;
}

export interface ResultType {
  heatId?: string;
  eventId?: string;
  winner?: string;
  judgeName?: string;
  Scores?: ScoreType[];
}
export interface StateType {
  judgeName?: string;
  activeHeat?: number;
  activeRound?: number;
  activeStage?: number;
}
export interface ScoreType {
  id?: string;
  heatId?: string;
  teamId?: string;
  judgeName?: string;
  name?: string;
  honorable?: boolean;
  clarity?: number;
  centrality?: number;
  response?: number;
  thoughtfulness?: number;
  judgeResponse?: number;
  commentary?: number;
  respectful?: number;
  total?: number;
}

export interface EventType {
  id?: string;
  name?: string;
  password?: string;
  hasStarted?: boolean;
  expirationTime?: string;
  createdAt?: string;
  activeHeat?: number;
  activeRound?: number;
  activeStage?: number;
  Teams?: TeamType[];
  Results?: ResultType[];
  States?: StateType[];
}

export interface UserType {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  Role?: RoleType;
  CasePermission: CasePermissionType;
}

export interface RoleType {
  id?: string;
  name: string;
}
export interface CasePermissionType {
  hasJuniorCase: boolean;
  hasMiddleCase: boolean;
  hasSeniorCase: boolean;
  hasTertiaryCase: boolean;
}

export interface InvitationType {
  id?: string;
  name: string;
  email: string;
  inviteUrl?: string;
}

export interface TeamType {
  id?: string;
  eventId?: string;
  name?: string;
  isActive?: boolean;
  deletedAt?: string;
}
