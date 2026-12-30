import { supabase } from "@/lib/supabase";

export type AccountType = "checking" | "wallet" | "savings" | "cash";
export type GoalStatus = "in_progress" | "completed";

export type Account = {
  id: string;
  name: string;
  type: AccountType;
  initial_balance: number;
  current_balance: number;
  is_active: boolean;
  created_at: string;
};

export type Goal = {
  id: string;
  name: string;
  category: string;
  target_amount: number;
  current_amount: number;
  target_date: string | null;
  status: GoalStatus;
  notes: string | null;
  created_at: string;
};

export type GoalContribution = {
  id: string;
  goal_id: string;
  account_id: string | null;
  amount: number;
  contribution_date: string;
  notes: string | null;
  created_at: string;
};

export function friendlyErrorMessage(error: { message: string } | string | null): string {
  if (!error) return "Ocorreu um problema inesperado. Tente novamente.";
  const raw = typeof error === "string" ? error : error.message;
  if (raw.includes("Failed to fetch") || raw.includes("NetworkError"))
    return "Não foi possível conectar. Verifique sua internet e tente novamente.";
  if (raw.includes("JWT") || raw.includes("session"))
    return "Sua sessão expirou. Faça login novamente.";
  return raw;
}

export async function fetchGoals(): Promise<Goal[]> {
  const { data, error } = await supabase
    .from("goals")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Goal[];
}

export async function createGoal(input: {
  name: string;
  category: string;
  target_amount: number;
  target_date: string | null;
  notes: string | null;
}): Promise<void> {
  const { error } = await supabase.from("goals").insert({
    name: input.name,
    category: input.category,
    target_amount: input.target_amount,
    target_date: input.target_date,
    notes: input.notes,
  });
  if (error) throw error;
}

export async function updateGoal(
  id: string,
  input: {
    name: string;
    category: string;
    target_amount: number;
    target_date: string | null;
    notes: string | null;
  },
): Promise<void> {
  const { error } = await supabase
    .from("goals")
    .update({
      name: input.name,
      category: input.category,
      target_amount: input.target_amount,
      target_date: input.target_date,
      notes: input.notes,
    })
    .eq("id", id);
  if (error) throw error;
}

export async function deleteGoal(id: string): Promise<void> {
  const { error } = await supabase.from("goals").delete().eq("id", id);
  if (error) throw error;
}

export async function fetchContributions(): Promise<GoalContribution[]> {
  const { data, error } = await supabase
    .from("goal_contributions")
    .select("*")
    .order("contribution_date", { ascending: false });
  if (error) throw error;
  return (data ?? []) as GoalContribution[];
}

export async function createContribution(input: {
  goal_id: string;
  account_id: string | null;
  amount: number;
  contribution_date: string;
  notes: string | null;
}): Promise<void> {
  const { error } = await supabase.from("goal_contributions").insert({
    goal_id: input.goal_id,
    account_id: input.account_id,
    amount: input.amount,
    contribution_date: input.contribution_date,
    notes: input.notes,
  });
  if (error) throw error;
}

export async function deleteContribution(id: string): Promise<void> {
  const { error } = await supabase.from("goal_contributions").delete().eq("id", id);
  if (error) throw error;
}

export async function fetchAccounts(): Promise<Account[]> {
  const { data, error } = await supabase
    .from("accounts")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data ?? []) as Account[];
}

export async function createAccount(input: {
  name: string;
  type: AccountType;
  initial_balance: number;
}): Promise<void> {
  const { error } = await supabase.from("accounts").insert({
    name: input.name,
    type: input.type,
    initial_balance: input.initial_balance,
    current_balance: input.initial_balance,
  });
  if (error) throw error;
}

export async function deleteAccount(id: string): Promise<void> {
  const { error } = await supabase.from("accounts").delete().eq("id", id);
  if (error) throw error;
}
