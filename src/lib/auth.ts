import { supabase } from './supabase'
import type { StarterType, TrainerData, ChapterProgressItem } from '@/types'

const SESSION_KEY = 'pokemon_session_v1'

export interface Session {
  trainerId: string
  trainerName: string
}

export function getSession(): Session | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function saveSession(session: Session): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function clearSession(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(SESSION_KEY)
  localStorage.removeItem('pokemon_adventure_v1')
}

export async function registerTrainer(
  name: string,
  starter: StarterType
): Promise<{ error?: string; session?: Session }> {
  try {
    const { data, error } = await supabase.rpc('register_trainer', {
      p_name: name,
      p_password: '1111',
      p_starter: starter,
    })

    if (error) {
      console.error('Register error:', error)
      if (error.message?.includes('unique') || error.code === '23505') {
        return { error: '이미 사용 중인 이름이에요! 다른 이름을 써보세요.' }
      }
      return { error: `오류: ${error.message ?? '알 수 없는 오류'}` }
    }

    if (!data) return { error: '서버 응답이 없어요. 잠시 후 다시 시도해주세요.' }
    if (data.error) return { error: data.error }

    const session: Session = { trainerId: data.id, trainerName: data.name }
    saveSession(session)
    return { session }
  } catch (e) {
    console.error('Register exception:', e)
    return { error: '네트워크 오류예요. 인터넷 연결을 확인해주세요.' }
  }
}

export async function loginTrainer(
  name: string,
  password: string
): Promise<{ error?: string; data?: Record<string, unknown> }> {
  try {
    const { data, error } = await supabase.rpc('login_trainer', {
      p_name: name,
      p_password: password,
    })

    if (error) {
      console.error('Login error:', error)
      return { error: `오류: ${error.message ?? '알 수 없는 오류'}` }
    }

    if (!data) return { error: '이름 또는 비밀번호가 틀렸어요!' }
    if (data.error) return { error: data.error }

    const session: Session = { trainerId: data.id, trainerName: data.name }
    saveSession(session)
    return { data }
  } catch (e) {
    console.error('Login exception:', e)
    return { error: '네트워크 오류예요. 인터넷 연결을 확인해주세요.' }
  }
}

export async function changePassword(
  trainerId: string,
  oldPassword: string,
  newPassword: string
): Promise<{ error?: string; success?: boolean }> {
  try {
    const { data, error } = await supabase.rpc('change_trainer_password', {
      p_id: trainerId,
      p_old_password: oldPassword,
      p_new_password: newPassword,
    })

    if (error) {
      console.error('Change password error:', error)
      return { error: `오류: ${error.message ?? '알 수 없는 오류'}` }
    }

    if (!data) return { error: '오류가 발생했어요.' }
    if (data.error) return { error: data.error }
    return { success: true }
  } catch (e) {
    console.error('Change password exception:', e)
    return { error: '네트워크 오류예요.' }
  }
}

export async function syncProgressToSupabase(
  trainerId: string,
  trainer: TrainerData,
  chapterProgress: Record<number, ChapterProgressItem>
): Promise<void> {
  try {
    const { error } = await supabase
      .from('trainers')
      .update({
        xp: trainer.xp,
        coins: trainer.coins,
        level: trainer.level,
        hp: trainer.hp,
        max_hp: trainer.maxHp,
        badges: trainer.badges,
        chapter_progress: chapterProgress,
        updated_at: new Date().toISOString(),
      })
      .eq('id', trainerId)

    if (error) console.error('Sync error:', error)
  } catch (e) {
    console.error('Sync exception:', e)
  }
}
