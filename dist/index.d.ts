import { z } from "zod/v4";
declare const RUFF_MODES: readonly ["packaged", "project"];
type RuffMode = (typeof RUFF_MODES)[number];
declare const AislopConfigSchema: z.ZodObject<{
  version: z.ZodDefault<z.ZodNumber>;
  engines: z.ZodDefault<z.ZodObject<{
    format: z.ZodDefault<z.ZodBoolean>;
    lint: z.ZodDefault<z.ZodBoolean>;
    "code-quality": z.ZodDefault<z.ZodBoolean>;
    "ai-slop": z.ZodDefault<z.ZodBoolean>;
    architecture: z.ZodDefault<z.ZodBoolean>;
    security: z.ZodDefault<z.ZodBoolean>;
  }, z.core.$strip>>;
  quality: z.ZodDefault<z.ZodObject<{
    maxFunctionLoc: z.ZodDefault<z.ZodNumber>;
    maxFileLoc: z.ZodDefault<z.ZodNumber>;
    maxNesting: z.ZodDefault<z.ZodNumber>;
    maxParams: z.ZodDefault<z.ZodNumber>;
    knip: z.ZodDefault<z.ZodEnum<{
      auto: "auto";
      always: "always";
      off: "off";
    }>>;
  }, z.core.$strip>>;
  lint: z.ZodDefault<z.ZodObject<{
    ruff: z.ZodOptional<z.ZodEnum<{
      packaged: "packaged";
      project: "project";
    }>>;
    typecheck: z.ZodDefault<z.ZodBoolean>;
    expoDoctor: z.ZodDefault<z.ZodBoolean>;
    csharp: z.ZodDefault<z.ZodObject<{
      projectEvaluation: z.ZodDefault<z.ZodBoolean>;
      jb: z.ZodDefault<z.ZodBoolean>;
      roslynator: z.ZodDefault<z.ZodBoolean>;
      jbSeverityFloor: z.ZodDefault<z.ZodEnum<{
        ERROR: "ERROR";
        WARNING: "WARNING";
        SUGGESTION: "SUGGESTION";
        HINT: "HINT";
      }>>;
      jbExcludeTypes: z.ZodDefault<z.ZodArray<z.ZodString>>;
      jbProjects: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    cpp: z.ZodDefault<z.ZodObject<{
      cppcheck: z.ZodDefault<z.ZodBoolean>;
      clangTidy: z.ZodDefault<z.ZodBoolean>;
      cppcheckEnable: z.ZodDefault<z.ZodString>;
      jb: z.ZodDefault<z.ZodBoolean>;
      jbProjects: z.ZodOptional<z.ZodString>;
      jbSeverityFloor: z.ZodDefault<z.ZodEnum<{
        ERROR: "ERROR";
        WARNING: "WARNING";
        SUGGESTION: "SUGGESTION";
        HINT: "HINT";
      }>>;
      jbExcludeTypes: z.ZodDefault<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>;
  }, z.core.$strip>>;
  security: z.ZodDefault<z.ZodObject<{
    audit: z.ZodDefault<z.ZodBoolean>;
    auditTimeout: z.ZodDefault<z.ZodNumber>;
    jvm: z.ZodOptional<z.ZodObject<{
      spotbugs: z.ZodDefault<z.ZodBoolean>;
      findSecBugs: z.ZodDefault<z.ZodBoolean>;
      findSecBugsPlugin: z.ZodOptional<z.ZodString>;
      dependencyCheck: z.ZodDefault<z.ZodBoolean>;
      bytecode: z.ZodDefault<z.ZodArray<z.ZodString>>;
      dependencies: z.ZodDefault<z.ZodArray<z.ZodString>>;
      classpath: z.ZodDefault<z.ZodArray<z.ZodString>>;
      spotbugsReports: z.ZodDefault<z.ZodArray<z.ZodString>>;
      dependencyCheckReports: z.ZodDefault<z.ZodArray<z.ZodString>>;
      timeout: z.ZodDefault<z.ZodNumber>;
      dataDirectory: z.ZodOptional<z.ZodString>;
      updateData: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strict>>;
  }, z.core.$strip>>;
  imports: z.ZodDefault<z.ZodObject<{
    provided: z.ZodDefault<z.ZodArray<z.ZodString>>;
  }, z.core.$strip>>;
  scoring: z.ZodDefault<z.ZodObject<{
    weights: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodNumber>>;
    thresholds: z.ZodDefault<z.ZodObject<{
      good: z.ZodDefault<z.ZodNumber>;
      ok: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>;
    smoothing: z.ZodDefault<z.ZodNumber>;
    maxPerRule: z.ZodDefault<z.ZodNumber>;
  }, z.core.$strip>>;
  ci: z.ZodDefault<z.ZodObject<{
    failBelow: z.ZodDefault<z.ZodNumber>;
    format: z.ZodDefault<z.ZodEnum<{
      json: "json";
    }>>;
    failOnMissingTools: z.ZodDefault<z.ZodBoolean>;
    baseline: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
  telemetry: z.ZodDefault<z.ZodObject<{
    enabled: z.ZodDefault<z.ZodBoolean>;
  }, z.core.$strip>>;
  fix: z.ZodDefault<z.ZodObject<{
    checks: z.ZodDefault<z.ZodArray<z.ZodString>>;
    checkTimeoutMs: z.ZodDefault<z.ZodNumber>;
  }, z.core.$strip>>;
  rules: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodEnum<{
    error: "error";
    off: "off";
    warning: "warning";
  }>>>;
  overrides: z.ZodDefault<z.ZodArray<z.ZodObject<{
    files: z.ZodArray<z.ZodString>;
    quality: z.ZodOptional<z.ZodObject<{
      maxFunctionLoc: z.ZodOptional<z.ZodNumber>;
      maxFileLoc: z.ZodOptional<z.ZodNumber>;
      maxNesting: z.ZodOptional<z.ZodNumber>;
      maxParams: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
    rules: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodEnum<{
      error: "error";
      off: "off";
      warning: "warning";
    }>>>;
  }, z.core.$strip>>>;
  exclude: z.ZodDefault<z.ZodArray<z.ZodString>>;
  include: z.ZodDefault<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
type AislopConfig = z.infer<typeof AislopConfigSchema>;
export declare const loadConfig: (directory: string) => AislopConfig;
type Language = "typescript" | "javascript" | "python" | "go" | "rust" | "java" | "scala" | "ruby" | "php" | "csharp" | "cpp";
type Framework = "nextjs" | "react" | "vite" | "remix" | "expo" | "astro" | "django" | "flask" | "fastapi" | "none";
interface ScopeAudit {
  selected: Record<string, number>;
  unsupported: Record<string, number>;
  excluded: Record<string, number>;
  generated: Record<string, number>;
  incomplete: boolean;
}
interface Coverage {
  readonly scope?: ScopeAudit;
  readonly dominantUnsupported: string | null;
  readonly scoreable: boolean;
  readonly failedEngines?: string[];
  readonly supportedFiles: number;
  readonly unsupportedFiles: number;
}
interface ProjectInfo {
  rootDirectory: string;
  projectName: string;
  languages: Language[];
  frameworks: Framework[];
  sourceFileCount: number;
  coverage: Coverage;
  installedTools: Record<string, boolean>;
}
interface DiscoveryInputs {
  readonly ruff?: RuffMode;
  readonly includePatterns?: string[];
  readonly installedTools?: Record<string, boolean>;
  readonly projectFiles?: string[];
  readonly sourceFiles?: string[];
}
export declare const discoverProject: (directory: string, excludePatterns?: string[], inputs?: DiscoveryInputs) => Promise<ProjectInfo>;
interface DoctorEngineRow {
  engine: string;
  tool: string;
  status: "ok" | "missing" | "skipped";
  remediation?: string;
  skipReason?: string;
}
interface BuildDoctorRenderInput {
  projectName: string;
  languageLabel: string;
  rows: DoctorEngineRow[];
  invocation: string;
  printBrand?: boolean;
}
export declare const buildDoctorRender: (input: BuildDoctorRenderInput) => string;
interface DoctorOptions {
  printBrand?: boolean;
}
export declare const doctorCommand: (directory: string, options?: DoctorOptions) => Promise<void>;
interface FixOptions {
  verbose: boolean;
  force?: boolean;
  /** Restrict to reversible fixes only (imports, comment removal, safe formatter runs) */
  safe?: boolean;
  dryRun?: boolean;
  changes?: boolean;
  staged?: boolean;
  base?: string;
  /** Agent CLI to launch with remaining issues (e.g. "claude", "codex") */
  agent?: string;
  /** Print the prompt to stdout instead of launching an agent */
  prompt?: boolean;
  showHeader?: boolean;
  printBrand?: boolean;
  /** Explicit project checks, appended after enabled config checks. */
  checks?: string[];
  /** Overrides `fix.checkTimeoutMs` for this run. */
  checkTimeoutMs?: number;
  runChecks?: boolean;
}
type RailStepStatus = "active" | "done" | "warn" | "failed" | "skipped";
interface RailStep {
  status: RailStepStatus;
  label: string;
  notes?: string[];
}
export declare const fixCommand: (directory: string, config: AislopConfig, options?: FixOptions) => Promise<{
  exitCode: number;
}>;
interface BuildInitRenderInput {
  steps: RailStep[];
  nextCommand: string;
  includeHeader?: boolean;
  printBrand?: boolean;
}
export declare const buildInitSuccessRender: (input: BuildInitRenderInput) => string;
interface InitOptions {
  printBrand?: boolean;
  strict?: boolean;
}
export declare const initCommand: (directory: string, options?: InitOptions) => Promise<void>;
interface RuleEntry {
  id: string;
  engine: string;
  severity: "error" | "warning" | "info";
  fixable: boolean;
}
interface BuildRulesRenderInput {
  rules: RuleEntry[];
  invocation?: string;
  printBrand?: boolean;
  includeHeader?: boolean;
}
export declare const buildRulesRender: (input: BuildRulesRenderInput) => string;
export declare const buildRuleDetailRender: (rule: RuleEntry, input?: {
  printBrand?: boolean;
  includeHeader?: boolean;
}) => string;
interface RulesOptions {
  printBrand?: boolean;
  interactive?: boolean;
}
export declare const rulesCommand: (directory: string, options?: RulesOptions) => Promise<void>;
interface ScanOptions {
  changes: boolean;
  staged: boolean;
  base?: string;
  verbose: boolean;
  json: boolean;
  sarif?: boolean;
  share?: boolean;
  jvmSecurity?: boolean;
  strictCoverage?: boolean;
  showHeader?: boolean;
  printBrand?: boolean;
  exclude?: string[];
  include?: string[];
  /** Used for telemetry to distinguish scan vs ci invocation */
  command?: "scan" | "ci";
}
type Severity = "error" | "warning" | "info";
type EngineName = "format" | "lint" | "code-quality" | "ai-slop" | "architecture" | "security";
type ChangeContext = "changed-line" | "existing-file-context" | "unknown";
interface Diagnostic {
  filePath: string;
  engine: EngineName;
  rule: string;
  severity: Severity;
  message: string;
  help: string;
  line: number;
  column: number;
  category: string;
  fixable: boolean;
  detail?: string;
  changeContext?: ChangeContext;
  baselined?: boolean;
}
interface EngineResult {
  engine: EngineName;
  diagnostics: Diagnostic[];
  elapsed: number;
  skipped: boolean;
  skipReason?: string;
  missingTools?: string[];
  failed?: boolean;
}
export declare const scanCommand: (directory: string, config: AislopConfig, options: ScanOptions) => Promise<{
  exitCode: number;
}>;
interface ScoreResult {
  score: number;
  label: string;
  effectiveSourceFileCount?: number;
  sourceFileCountMode?: "provided" | "estimated-from-diagnostics" | "not-needed";
}
export declare const calculateScore: (diagnostics: Diagnostic[], weights: Record<string, number>, thresholds: {
  good: number;
  ok: number;
}, sourceFileCount?: number, smoothing?: number, maxPerRule?: number) => ScoreResult;
export type { AislopConfig, Diagnostic, EngineName, EngineResult, Framework, Language, ProjectInfo, ScoreResult, Severity };