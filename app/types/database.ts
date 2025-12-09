export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      completed_exercises: {
        Row: {
          completed_workout_id: string
          created_at: string | null
          exercise_definition_id: string | null
          id: string
          name_override: string | null
          notes: string | null
          order_index: number
          updated_at: string | null
          user_id: string
        }
        Insert: {
          completed_workout_id: string
          created_at?: string | null
          exercise_definition_id?: string | null
          id?: string
          name_override?: string | null
          notes?: string | null
          order_index: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          completed_workout_id?: string
          created_at?: string | null
          exercise_definition_id?: string | null
          id?: string
          name_override?: string | null
          notes?: string | null
          order_index?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "completed_exercises_completed_workout_id_fkey"
            columns: ["completed_workout_id"]
            isOneToOne: false
            referencedRelation: "completed_workouts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "completed_exercises_exercise_definition_id_fkey"
            columns: ["exercise_definition_id"]
            isOneToOne: false
            referencedRelation: "exercise_definitions"
            referencedColumns: ["id"]
          },
        ]
      }
      completed_sets: {
        Row: {
          actual_distance: number | null
          actual_duration_sec: number | null
          actual_reps: number | null
          actual_weight: number | null
          completed_exercise_id: string
          created_at: string | null
          id: string
          set_index: number
          set_template_id: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          actual_distance?: number | null
          actual_duration_sec?: number | null
          actual_reps?: number | null
          actual_weight?: number | null
          completed_exercise_id: string
          created_at?: string | null
          id?: string
          set_index: number
          set_template_id?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          actual_distance?: number | null
          actual_duration_sec?: number | null
          actual_reps?: number | null
          actual_weight?: number | null
          completed_exercise_id?: string
          created_at?: string | null
          id?: string
          set_index?: number
          set_template_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "completed_sets_completed_exercise_id_fkey"
            columns: ["completed_exercise_id"]
            isOneToOne: false
            referencedRelation: "completed_exercises"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "completed_sets_set_template_id_fkey"
            columns: ["set_template_id"]
            isOneToOne: false
            referencedRelation: "set_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      completed_workouts: {
        Row: {
          created_at: string | null
          duration_sec: number | null
          id: string
          notes: string | null
          performed_at: string
          program_id: string | null
          scheduled_workout_id: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          duration_sec?: number | null
          id?: string
          notes?: string | null
          performed_at?: string
          program_id?: string | null
          scheduled_workout_id?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          duration_sec?: number | null
          id?: string
          notes?: string | null
          performed_at?: string
          program_id?: string | null
          scheduled_workout_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "completed_workouts_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "completed_workouts_scheduled_workout_id_fkey"
            columns: ["scheduled_workout_id"]
            isOneToOne: false
            referencedRelation: "scheduled_workouts"
            referencedColumns: ["id"]
          },
        ]
      }
      exercise_definitions: {
        Row: {
          created_at: string | null
          default_notes: string | null
          default_unit: string | null
          id: string
          name: string
          tags: string[] | null
          type: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          default_notes?: string | null
          default_unit?: string | null
          id?: string
          name: string
          tags?: string[] | null
          type: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          default_notes?: string | null
          default_unit?: string | null
          id?: string
          name?: string
          tags?: string[] | null
          type?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      program_workout_templates: {
        Row: {
          created_at: string | null
          day_index: number
          id: string
          name: string
          notes: string | null
          program_id: string
          updated_at: string | null
          user_id: string
          week_index: number
        }
        Insert: {
          created_at?: string | null
          day_index: number
          id?: string
          name: string
          notes?: string | null
          program_id: string
          updated_at?: string | null
          user_id: string
          week_index: number
        }
        Update: {
          created_at?: string | null
          day_index?: number
          id?: string
          name?: string
          notes?: string | null
          program_id?: string
          updated_at?: string | null
          user_id?: string
          week_index?: number
        }
        Relationships: [
          {
            foreignKeyName: "program_workout_templates_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      programs: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          name: string
          schedule_mode: string
          start_date: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          name: string
          schedule_mode: string
          start_date?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          name?: string
          schedule_mode?: string
          start_date?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      scheduled_workouts: {
        Row: {
          created_at: string | null
          id: string
          program_workout_template_id: string | null
          scheduled_date: string
          standalone_workout_template_id: string | null
          status: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          program_workout_template_id?: string | null
          scheduled_date: string
          standalone_workout_template_id?: string | null
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          program_workout_template_id?: string | null
          scheduled_date?: string
          standalone_workout_template_id?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduled_workouts_program_workout_template_id_fkey"
            columns: ["program_workout_template_id"]
            isOneToOne: false
            referencedRelation: "program_workout_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduled_workouts_standalone_workout_template_id_fkey"
            columns: ["standalone_workout_template_id"]
            isOneToOne: false
            referencedRelation: "standalone_workout_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      set_templates: {
        Row: {
          created_at: string | null
          id: string
          meta: Json | null
          planned_distance: number | null
          planned_duration_sec: number | null
          planned_reps: number | null
          planned_weight: number | null
          set_index: number
          updated_at: string | null
          user_id: string
          workout_exercise_template_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          meta?: Json | null
          planned_distance?: number | null
          planned_duration_sec?: number | null
          planned_reps?: number | null
          planned_weight?: number | null
          set_index: number
          updated_at?: string | null
          user_id: string
          workout_exercise_template_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          meta?: Json | null
          planned_distance?: number | null
          planned_duration_sec?: number | null
          planned_reps?: number | null
          planned_weight?: number | null
          set_index?: number
          updated_at?: string | null
          user_id?: string
          workout_exercise_template_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "set_templates_workout_exercise_template_id_fkey"
            columns: ["workout_exercise_template_id"]
            isOneToOne: false
            referencedRelation: "workout_exercise_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      standalone_workout_templates: {
        Row: {
          created_at: string | null
          id: string
          name: string
          notes: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          name: string
          notes?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          name?: string
          notes?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      workout_exercise_templates: {
        Row: {
          created_at: string | null
          exercise_definition_id: string
          id: string
          notes: string | null
          order_index: number
          program_workout_template_id: string | null
          standalone_workout_template_id: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          exercise_definition_id: string
          id?: string
          notes?: string | null
          order_index: number
          program_workout_template_id?: string | null
          standalone_workout_template_id?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          exercise_definition_id?: string
          id?: string
          notes?: string | null
          order_index?: number
          program_workout_template_id?: string | null
          standalone_workout_template_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workout_exercise_templates_exercise_definition_id_fkey"
            columns: ["exercise_definition_id"]
            isOneToOne: false
            referencedRelation: "exercise_definitions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workout_exercise_templates_program_workout_template_id_fkey"
            columns: ["program_workout_template_id"]
            isOneToOne: false
            referencedRelation: "program_workout_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workout_exercise_templates_standalone_workout_template_id_fkey"
            columns: ["standalone_workout_template_id"]
            isOneToOne: false
            referencedRelation: "standalone_workout_templates"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
