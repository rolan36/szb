export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          username: string
          created_at: string
        }
        Insert: {
          id: string
          username: string
          created_at?: string
        }
        Update: {
          id?: string
          username?: string
          created_at?: string
        }
      }
      decks: {
        Row: {
          id: string
          user_id: string
          name: string
          description: string | null
          deck_code: string
          format: string
          is_public: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          description?: string | null
          deck_code: string
          format?: string
          is_public?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          description?: string | null
          deck_code?: string
          format?: string
          is_public?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      ban_records: {
        Row: {
          id: string
          player_id: string
          guild: string | null
          reason: string | null
          created_at: string
          reporter_id: string | null
          reported_by: string
        }
        Insert: {
          id?: string
          player_id: string
          guild?: string | null
          reason?: string | null
          created_at?: string
          reporter_id?: string | null
          reported_by: string
        }
        Update: {
          id?: string
          player_id?: string
          guild?: string | null
          reason?: string | null
          created_at?: string
          reporter_id?: string | null
          reported_by?: string
        }
      }
    }
  }
}
