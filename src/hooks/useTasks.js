// src/hooks/useTasks.js
// ────────────────────────────────────────────────
// Custom hook: all Supabase CRUD + real-time logic
// ────────────────────────────────────────────────
import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'

export function useTasks() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // ── Fetch all tasks on mount ──────────────────
  const fetchTasks = useCallback(async () => {
    setLoading(true)
    setError(null)
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) setError(error.message)
    else setTasks(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchTasks()

    // ── Real-time subscription ──────────────────
    const channel = supabase
      .channel('tasks_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'tasks' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setTasks((prev) => [payload.new, ...prev])
          } else if (payload.eventType === 'UPDATE') {
            setTasks((prev) =>
              prev.map((t) => (t.id === payload.new.id ? payload.new : t))
            )
          } else if (payload.eventType === 'DELETE') {
            setTasks((prev) => prev.filter((t) => t.id !== payload.old.id))
          }
        }
      )
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [fetchTasks])

  // ── Add task ─────────────────────────────────
  const addTask = useCallback(async (taskText) => {
    const trimmed = taskText.trim()
    if (!trimmed) return

    const { error } = await supabase
      .from('tasks')
      .insert([{ task_text: trimmed, is_completed: false }])

    if (error) setError(error.message)
  }, [])

  // ── Toggle completion ─────────────────────────
  const toggleTask = useCallback(async (id, currentState) => {
    const { error } = await supabase
      .from('tasks')
      .update({ is_completed: !currentState })
      .eq('id', id)

    if (error) setError(error.message)
  }, [])

  // ── Delete task ───────────────────────────────
  const deleteTask = useCallback(async (id) => {
    const { error } = await supabase.from('tasks').delete().eq('id', id)
    if (error) setError(error.message)
  }, [])

  return { tasks, loading, error, addTask, toggleTask, deleteTask }
}
