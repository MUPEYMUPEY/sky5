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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      angelo_invoices_cache: {
        Row: {
          amount_residual: number
          amount_total: number
          currency: string | null
          due_date: string | null
          id: string
          invoice_date: string | null
          last_reminder_at: string | null
          last_reminder_level: number | null
          name: string
          odoo_id: number
          partner_email: string | null
          partner_id: number | null
          partner_name: string | null
          payment_state: string | null
          reminder_count: number
          sale_orders: string | null
          synced_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_residual?: number
          amount_total?: number
          currency?: string | null
          due_date?: string | null
          id?: string
          invoice_date?: string | null
          last_reminder_at?: string | null
          last_reminder_level?: number | null
          name: string
          odoo_id: number
          partner_email?: string | null
          partner_id?: number | null
          partner_name?: string | null
          payment_state?: string | null
          reminder_count?: number
          sale_orders?: string | null
          synced_at?: string
          user_id?: string | null
        }
        Update: {
          amount_residual?: number
          amount_total?: number
          currency?: string | null
          due_date?: string | null
          id?: string
          invoice_date?: string | null
          last_reminder_at?: string | null
          last_reminder_level?: number | null
          name?: string
          odoo_id?: number
          partner_email?: string | null
          partner_id?: number | null
          partner_name?: string | null
          payment_state?: string | null
          reminder_count?: number
          sale_orders?: string | null
          synced_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      angelo_reminder_logs: {
        Row: {
          amount_residual: number | null
          body: string | null
          created_at: string | null
          days_overdue: number | null
          error: string | null
          id: string
          invoice_name: string | null
          invoice_odoo_id: number | null
          level: number | null
          partner_email: string | null
          partner_name: string | null
          status: string
          subject: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_residual?: number | null
          body?: string | null
          created_at?: string | null
          days_overdue?: number | null
          error?: string | null
          id?: string
          invoice_name?: string | null
          invoice_odoo_id?: number | null
          level?: number | null
          partner_email?: string | null
          partner_name?: string | null
          status?: string
          subject?: string | null
          user_id?: string | null
        }
        Update: {
          amount_residual?: number | null
          body?: string | null
          created_at?: string | null
          days_overdue?: number | null
          error?: string | null
          id?: string
          invoice_name?: string | null
          invoice_odoo_id?: number | null
          level?: number | null
          partner_email?: string | null
          partner_name?: string | null
          status?: string
          subject?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      angelo_reminder_rules: {
        Row: {
          active: boolean
          created_at: string | null
          days_overdue: number
          firmness: string
          id: string
          instructions: string
          level: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string | null
          days_overdue: number
          firmness?: string
          id?: string
          instructions: string
          level: number
          user_id?: string | null
        }
        Update: {
          active?: boolean
          created_at?: string | null
          days_overdue?: number
          firmness?: string
          id?: string
          instructions?: string
          level?: number
          user_id?: string | null
        }
        Relationships: []
      }
      angelo_run_logs: {
        Row: {
          finished_at: string | null
          id: string
          invoices_found: number
          message: string | null
          overdue_found: number
          reminders_sent: number
          started_at: string
          status: string
          trigger: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          finished_at?: string | null
          id?: string
          invoices_found?: number
          message?: string | null
          overdue_found?: number
          reminders_sent?: number
          started_at?: string
          status?: string
          trigger?: string
          user_id?: string | null
        }
        Update: {
          finished_at?: string | null
          id?: string
          invoices_found?: number
          message?: string | null
          overdue_found?: number
          reminders_sent?: number
          started_at?: string
          status?: string
          trigger?: string
          user_id?: string | null
        }
        Relationships: []
      }
      angelo_settings: {
        Row: {
          agent_name: string
          attach_pdf: boolean
          auto_send: boolean
          cc_emails: string
          company_name: string | null
          excluded_partners: string
          extra_instructions: string
          language: string
          legal_text: string
          min_amount: number
          min_days_between_reminders: number
          signature: string
          tone: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_name?: string
          attach_pdf?: boolean
          auto_send?: boolean
          cc_emails?: string
          company_name?: string | null
          excluded_partners?: string
          extra_instructions?: string
          language?: string
          legal_text?: string
          min_amount?: number
          min_days_between_reminders?: number
          signature?: string
          tone?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          agent_name?: string
          attach_pdf?: boolean
          auto_send?: boolean
          cc_emails?: string
          company_name?: string | null
          excluded_partners?: string
          extra_instructions?: string
          language?: string
          legal_text?: string
          min_amount?: number
          min_days_between_reminders?: number
          signature?: string
          tone?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      aura_assistant_logs: {
        Row: {
          action_type: string
          app: string
          created_at: string
          detail: NonNullable<Json>
          error: string | null
          id: string
          metadata: NonNullable<Json>
          query: string
          reply: string | null
          request: string | null
          response_summary: string | null
          session_id: string | null
          sources: string[] | null
          status: string
          target: string | null
          user_id: string
          value: string | null
        }
        ComputedFields: never
        Insert: {
          action_type: string
          app: string
          created_at?: string
          detail?: NonNullable<Json>
          error?: string | null
          id?: string
          metadata?: NonNullable<Json>
          query: string
          reply?: string | null
          request?: string | null
          response_summary?: string | null
          session_id?: string | null
          sources?: string[] | null
          status: string
          target?: string | null
          user_id: string
          value?: string | null
        }
        Update: {
          action_type?: string
          app?: string
          created_at?: string
          detail?: NonNullable<Json>
          error?: string | null
          id?: string
          metadata?: NonNullable<Json>
          query?: string
          reply?: string | null
          request?: string | null
          response_summary?: string | null
          session_id?: string | null
          sources?: string[] | null
          status?: string
          target?: string | null
          user_id?: string
          value?: string | null
        }
        Relationships: []
      }
      aura_messages: {
        Row: {
          board: string
          content: string
          created_at: string
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          board: string
          content: string
          created_at?: string
          id?: string
          role: string
          user_id: string
        }
        Update: {
          board?: string
          content?: string
          created_at?: string
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      aws_agent_settings: {
        Row: {
          card_encrypted: string | null
          card_last4: string | null
          google_email: string | null
          google_refresh_token_encrypted: string | null
          model: string
          profile: NonNullable<Json>
          signup_email: string | null
          signup_password_encrypted: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          card_encrypted?: string | null
          card_last4?: string | null
          google_email?: string | null
          google_refresh_token_encrypted?: string | null
          model: string
          profile?: NonNullable<Json>
          signup_email?: string | null
          signup_password_encrypted?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          card_encrypted?: string | null
          card_last4?: string | null
          google_email?: string | null
          google_refresh_token_encrypted?: string | null
          model?: string
          profile?: NonNullable<Json>
          signup_email?: string | null
          signup_password_encrypted?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      aws_sites: {
        Row: {
          auto_created: boolean | null
          cookies_encrypted: string | null
          created_at: string
          credentials_encrypted: Json | null
          domain: string | null
          id: string
          login_email: string | null
          metadata: Json | null
          name: string
          notes: string | null
          password_encrypted: string | null
          region: string | null
          status: string
          updated_at: string
          url: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auto_created?: boolean | null
          cookies_encrypted?: string | null
          created_at?: string
          credentials_encrypted?: Json | null
          domain?: string | null
          id?: string
          login_email?: string | null
          metadata?: Json | null
          name: string
          notes?: string | null
          password_encrypted?: string | null
          region?: string | null
          status?: string
          updated_at?: string
          url?: string | null
          user_id: string
        }
        Update: {
          auto_created?: boolean | null
          cookies_encrypted?: string | null
          created_at?: string
          credentials_encrypted?: Json | null
          domain?: string | null
          id?: string
          login_email?: string | null
          metadata?: Json | null
          name?: string
          notes?: string | null
          password_encrypted?: string | null
          region?: string | null
          status?: string
          updated_at?: string
          url?: string | null
          user_id?: string
        }
        Relationships: []
      }
      aws_tasks: {
        Row: {
          action: string
          command: string | null
          cookies_encrypted: string | null
          created_at: string
          ended_at: string | null
          error_details: string | null
          goal: string | null
          id: string
          last_observation: string | null
          last_screenshot: string | null
          last_url: string | null
          logs: Json | null
          output_data: Json | null
          payload: Json | null
          result: string | null
          retry_count: number
          session_endpoint: string | null
          signup_at: string | null
          site_id: string
          start_url: string | null
          started_at: string | null
          status: string
          step_count: number | null
          step_index: number
          steps: Json | null
          target_url: string | null
          timezone: string | null
          total_steps: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          command?: string | null
          cookies_encrypted?: string | null
          created_at?: string
          ended_at?: string | null
          error_details?: string | null
          goal?: string | null
          id?: string
          last_observation?: string | null
          last_screenshot?: string | null
          last_url?: string | null
          logs?: Json | null
          output_data?: Json | null
          payload?: Json | null
          result?: string | null
          retry_count?: number
          session_endpoint?: string | null
          signup_at?: string | null
          site_id: string
          start_url?: string | null
          started_at?: string | null
          status?: string
          step_count?: number | null
          step_index?: number
          steps?: Json | null
          target_url?: string | null
          timezone?: string | null
          total_steps?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          action?: string
          command?: string | null
          cookies_encrypted?: string | null
          created_at?: string
          ended_at?: string | null
          error_details?: string | null
          goal?: string | null
          id?: string
          last_observation?: string | null
          last_screenshot?: string | null
          last_url?: string | null
          logs?: Json | null
          output_data?: Json | null
          payload?: Json | null
          result?: string | null
          retry_count?: number
          session_endpoint?: string | null
          signup_at?: string | null
          site_id?: string
          start_url?: string | null
          started_at?: string | null
          status?: string
          step_count?: number | null
          step_index?: number
          steps?: Json | null
          target_url?: string | null
          timezone?: string | null
          total_steps?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "aws_tasks_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "aws_sites"
            referencedColumns: ["id"]
          },
        ]
      }
      biz_appointments: {
        Row: {
          contact_id: string
          created_at: string
          id: string
          location: string
          starts_at: string | null
          status: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          created_at?: string
          id?: string
          location: string
          starts_at?: string | null
          status: string
          title: string
          user_id: string
        }
        Update: {
          contact_id?: string
          created_at?: string
          id?: string
          location?: string
          starts_at?: string | null
          status?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      biz_contact_fields: {
        Row: {
          contact_id: string
          created_at: string
          id: string
          label: string
          user_id: string
          value: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          created_at?: string
          id?: string
          label: string
          user_id: string
          value: string
        }
        Update: {
          contact_id?: string
          created_at?: string
          id?: string
          label?: string
          user_id?: string
          value?: string
        }
        Relationships: []
      }
      biz_contacts: {
        Row: {
          avatar_url: string | null
          company: string
          created_at: string
          email: string
          first_name: string
          id: string
          last_name: string
          linkedin: string
          location: string
          met_context: string
          next_followup_at: string | null
          phone: string
          quote: string
          relation_score: number
          share_enabled: boolean
          share_token: string
          status: string
          title: string
          updated_at: string | null
          user_id: string
          website: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          company: string
          created_at?: string
          email: string
          first_name: string
          id?: string
          last_name: string
          linkedin: string
          location: string
          met_context: string
          next_followup_at?: string | null
          phone: string
          quote: string
          relation_score?: number
          share_enabled?: boolean
          share_token: string
          status: string
          title: string
          updated_at?: string | null
          user_id: string
          website: string
        }
        Update: {
          avatar_url?: string | null
          company?: string
          created_at?: string
          email?: string
          first_name?: string
          id?: string
          last_name?: string
          linkedin?: string
          location?: string
          met_context?: string
          next_followup_at?: string | null
          phone?: string
          quote?: string
          relation_score?: number
          share_enabled?: boolean
          share_token?: string
          status?: string
          title?: string
          updated_at?: string | null
          user_id?: string
          website?: string
        }
        Relationships: []
      }
      biz_documents: {
        Row: {
          contact_id: string
          created_at: string
          id: string
          mime: string
          name: string
          size: number
          storage_path: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          created_at?: string
          id?: string
          mime: string
          name: string
          size?: number
          storage_path: string
          user_id: string
        }
        Update: {
          contact_id?: string
          created_at?: string
          id?: string
          mime?: string
          name?: string
          size?: number
          storage_path?: string
          user_id?: string
        }
        Relationships: []
      }
      biz_interactions: {
        Row: {
          contact_id: string
          content: string
          created_at: string
          id: string
          kind: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          content: string
          created_at?: string
          id?: string
          kind: string
          user_id: string
        }
        Update: {
          contact_id?: string
          content?: string
          created_at?: string
          id?: string
          kind?: string
          user_id?: string
        }
        Relationships: []
      }
      biz_invoices: {
        Row: {
          amount: number
          contact_id: string
          created_at: string
          id: string
          issued_at: string | null
          number: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          contact_id: string
          created_at?: string
          id?: string
          issued_at?: string | null
          number: string
          status: string
          user_id: string
        }
        Update: {
          amount?: number
          contact_id?: string
          created_at?: string
          id?: string
          issued_at?: string | null
          number?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      biz_links: {
        Row: {
          app_slug: string
          contact_id: string
          created_at: string
          id: string
          label: string
          metadata: NonNullable<Json>
          target_id: string
          target_table: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          app_slug: string
          contact_id: string
          created_at?: string
          id?: string
          label: string
          metadata?: NonNullable<Json>
          target_id: string
          target_table: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          app_slug?: string
          contact_id?: string
          created_at?: string
          id?: string
          label?: string
          metadata?: NonNullable<Json>
          target_id?: string
          target_table?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      biz_profiles: {
        Row: {
          avatar_url: string | null
          company: string
          created_at: string
          email: string
          full_name: string
          id: string
          linkedin: string
          location: string
          phone: string
          share_enabled: boolean
          share_token: string
          title: string
          updated_at: string | null
          website: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          company: string
          created_at?: string
          email: string
          full_name: string
          id: string
          linkedin: string
          location: string
          phone: string
          share_enabled?: boolean
          share_token: string
          title: string
          updated_at?: string | null
          website: string
        }
        Update: {
          avatar_url?: string | null
          company?: string
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          linkedin?: string
          location?: string
          phone?: string
          share_enabled?: boolean
          share_token?: string
          title?: string
          updated_at?: string | null
          website?: string
        }
        Relationships: []
      }
      biz_tasks: {
        Row: {
          contact_id: string
          created_at: string
          done: boolean
          due_at: string | null
          id: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          created_at?: string
          done?: boolean
          due_at?: string | null
          id?: string
          title: string
          user_id: string
        }
        Update: {
          contact_id?: string
          created_at?: string
          done?: boolean
          due_at?: string | null
          id?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      bp_plans: {
        Row: {
          brand: string | null
          content: Json | null
          created_at: string | null
          error_message: string | null
          id: string
          quality: string
          raw_markdown: string | null
          sector: string
          source_filename: string | null
          source_path: string | null
          status: string
          summary: string | null
          title: string
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          brand?: string | null
          content?: Json | null
          created_at?: string | null
          error_message?: string | null
          id?: string
          quality?: string
          raw_markdown?: string | null
          sector: string
          source_filename?: string | null
          source_path?: string | null
          status?: string
          summary?: string | null
          title: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          brand?: string | null
          content?: Json | null
          created_at?: string | null
          error_message?: string | null
          id?: string
          quality?: string
          raw_markdown?: string | null
          sector?: string
          source_filename?: string | null
          source_path?: string | null
          status?: string
          summary?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      bp_settings: {
        Row: {
          created_at: string | null
          default_brand: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          default_brand?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          default_brand?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      browserless_connections: {
        Row: {
          api_key: string
          created_at: string
          endpoint: string
          last_tested_at: string | null
          status: string
          status_message: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          api_key: string
          created_at?: string
          endpoint: string
          last_tested_at?: string | null
          status: string
          status_message?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          api_key?: string
          created_at?: string
          endpoint?: string
          last_tested_at?: string | null
          status?: string
          status_message?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      calendsky_appointments: {
        Row: {
          buffer_min: number | null
          category: string | null
          client: string | null
          created_at: string
          end_at: string | null
          id: string
          location: string | null
          notes: string | null
          start_at: string | null
          status: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          buffer_min?: number | null
          category?: string | null
          client?: string | null
          created_at?: string
          end_at?: string | null
          id?: string
          location?: string | null
          notes?: string | null
          start_at?: string | null
          status?: string | null
          title: string
          user_id: string
        }
        Update: {
          buffer_min?: number | null
          category?: string | null
          client?: string | null
          created_at?: string
          end_at?: string | null
          id?: string
          location?: string | null
          notes?: string | null
          start_at?: string | null
          status?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      calendsky_meetings: {
        Row: {
          actions: Json | null
          category: string | null
          created_at: string
          decisions: Json | null
          duration_min: number | null
          id: string
          meeting_date: string | null
          next_steps: Json | null
          participants: Json | null
          risks: Json | null
          score_clarity: number | null
          score_decision: number | null
          score_efficiency: number | null
          score_engagement: number | null
          score_global: number | null
          sentiment: string | null
          summary: string | null
          title: string
          topics: Json | null
          transcript: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actions?: Json | null
          category?: string | null
          created_at?: string
          decisions?: Json | null
          duration_min?: number | null
          id?: string
          meeting_date?: string | null
          next_steps?: Json | null
          participants?: Json | null
          risks?: Json | null
          score_clarity?: number | null
          score_decision?: number | null
          score_efficiency?: number | null
          score_engagement?: number | null
          score_global?: number | null
          sentiment?: string | null
          summary?: string | null
          title: string
          topics?: Json | null
          transcript?: string | null
          user_id: string
        }
        Update: {
          actions?: Json | null
          category?: string | null
          created_at?: string
          decisions?: Json | null
          duration_min?: number | null
          id?: string
          meeting_date?: string | null
          next_steps?: Json | null
          participants?: Json | null
          risks?: Json | null
          score_clarity?: number | null
          score_decision?: number | null
          score_efficiency?: number | null
          score_engagement?: number | null
          score_global?: number | null
          sentiment?: string | null
          summary?: string | null
          title?: string
          topics?: Json | null
          transcript?: string | null
          user_id?: string
        }
        Relationships: []
      }
      calendsky_planner_notes: {
        Row: {
          color: string | null
          content: string
          created_at: string
          day: string | null
          done: boolean | null
          id: string
          kind: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          content: string
          created_at?: string
          day?: string | null
          done?: boolean | null
          id?: string
          kind?: string | null
          user_id: string
        }
        Update: {
          color?: string | null
          content?: string
          created_at?: string
          day?: string | null
          done?: boolean | null
          id?: string
          kind?: string | null
          user_id?: string
        }
        Relationships: []
      }
      campaign_emails: {
        Row: {
          campaign_id: string
          created_at: string
          design: NonNullable<Json>
          from_email: string
          from_name: string
          html: string
          id: string
          name: string | null
          order_index: number | null
          preheader: string | null
          reply_to: string | null
          scheduled_at: string | null
          sent_at: string | null
          status: string
          subject: string
          template_id: string | null
          title: string
          updated_at: string
          user_id: string
          variables: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          design?: NonNullable<Json>
          from_email: string
          from_name: string
          html: string
          id?: string
          name?: string | null
          order_index?: number | null
          preheader?: string | null
          reply_to?: string | null
          scheduled_at?: string | null
          sent_at?: string | null
          status: string
          subject: string
          template_id?: string | null
          title: string
          updated_at?: string
          user_id: string
          variables?: NonNullable<Json>
        }
        Update: {
          campaign_id?: string
          created_at?: string
          design?: NonNullable<Json>
          from_email?: string
          from_name?: string
          html?: string
          id?: string
          name?: string | null
          order_index?: number | null
          preheader?: string | null
          reply_to?: string | null
          scheduled_at?: string | null
          sent_at?: string | null
          status?: string
          subject?: string
          template_id?: string | null
          title?: string
          updated_at?: string
          user_id?: string
          variables?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "campaign_emails_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_events: {
        Row: {
          campaign_id: string
          created_at: string
          details: Json | null
          event_timestamp: string
          event_type: string
          id: string
          recipient: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          details?: Json | null
          event_timestamp: string
          event_type: string
          id?: string
          recipient: string
          user_id: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          details?: Json | null
          event_timestamp?: string
          event_type?: string
          id?: string
          recipient?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_events_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_kpis: {
        Row: {
          bounced_count: number
          campaign_id: string
          click_rate: number
          clicked_count: number
          complained_count: number
          delivered_count: number
          delivery_rate: number
          last_synced_at: string
          open_rate: number
          opened_count: number
          raw_stats: Json | null
          unique_clicked_count: number
          unique_opened_count: number
          unsubscribed_count: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bounced_count?: number
          campaign_id: string
          click_rate?: number
          clicked_count?: number
          complained_count?: number
          delivered_count?: number
          delivery_rate?: number
          last_synced_at?: string
          open_rate?: number
          opened_count?: number
          raw_stats?: Json | null
          unique_clicked_count?: number
          unique_opened_count?: number
          unsubscribed_count?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          bounced_count?: number
          campaign_id?: string
          click_rate?: number
          clicked_count?: number
          complained_count?: number
          delivered_count?: number
          delivery_rate?: number
          last_synced_at?: string
          open_rate?: number
          opened_count?: number
          raw_stats?: Json | null
          unique_clicked_count?: number
          unique_opened_count?: number
          unsubscribed_count?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_kpis_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: true
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_schedules: {
        Row: {
          campaign_id: string
          created_at: string
          error: string | null
          failed_count: number
          html: string
          id: string
          scheduled_at: string
          sent_at: string | null
          sent_count: number
          status: string
          subject: string
          title: string
          total_count: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          error?: string | null
          failed_count?: number
          html: string
          id?: string
          scheduled_at: string
          sent_at?: string | null
          sent_count?: number
          status: string
          subject: string
          title: string
          total_count?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          error?: string | null
          failed_count?: number
          html?: string
          id?: string
          scheduled_at?: string
          sent_at?: string | null
          sent_count?: number
          status?: string
          subject?: string
          title?: string
          total_count?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_schedules_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      campaigns: {
        Row: {
          campaign_type: string
          contact_list_id: string | null
          created_at: string
          error: string | null
          failed_count: number | null
          from_email: string
          from_name: string
          html: string | null
          id: string
          name: string | null
          preheader: string | null
          recipients: string[] | null
          recipients_data: Json | null
          reply_to: string | null
          scheduled_at: string | null
          sent_at: string | null
          sent_count: number | null
          status: string
          subject: string
          template_design: NonNullable<Json>
          template_html: string
          template_id: string | null
          title: string
          total_recipients: number | null
          updated_at: string
          user_id: string
          variables: NonNullable<Json>
          workflow_id: string | null
          workflow_step_id: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_type: string
          contact_list_id?: string | null
          created_at?: string
          error?: string | null
          failed_count?: number | null
          from_email: string
          from_name: string
          html?: string | null
          id?: string
          name?: string | null
          preheader?: string | null
          recipients?: string[] | null
          recipients_data?: Json | null
          reply_to?: string | null
          scheduled_at?: string | null
          sent_at?: string | null
          sent_count?: number | null
          status: string
          subject: string
          template_design?: NonNullable<Json>
          template_html: string
          template_id?: string | null
          title: string
          total_recipients?: number | null
          updated_at?: string
          user_id: string
          variables?: NonNullable<Json>
          workflow_id?: string | null
          workflow_step_id?: string | null
        }
        Update: {
          campaign_type?: string
          contact_list_id?: string | null
          created_at?: string
          error?: string | null
          failed_count?: number | null
          from_email?: string
          from_name?: string
          html?: string | null
          id?: string
          name?: string | null
          preheader?: string | null
          recipients?: string[] | null
          recipients_data?: Json | null
          reply_to?: string | null
          scheduled_at?: string | null
          sent_at?: string | null
          sent_count?: number | null
          status?: string
          subject?: string
          template_design?: NonNullable<Json>
          template_html?: string
          template_id?: string | null
          title?: string
          total_recipients?: number | null
          updated_at?: string
          user_id?: string
          variables?: NonNullable<Json>
          workflow_id?: string | null
          workflow_step_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "campaigns_contact_list_id_fkey"
            columns: ["contact_list_id"]
            isOneToOne: false
            referencedRelation: "contact_lists"
            referencedColumns: ["id"]
          },
        ]
      }
      chk_api_call_logs: {
        Row: {
          app_id: string | null
          app_name: string | null
          created_at: string
          duration_ms: number | null
          endpoint: string
          error_message: string | null
          id: string
          method: string
          request_payload: Json | null
          response_payload: Json | null
          status_code: number | null
          success: boolean | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          app_id?: string | null
          app_name?: string | null
          created_at?: string
          duration_ms?: number | null
          endpoint: string
          error_message?: string | null
          id?: string
          method: string
          request_payload?: Json | null
          response_payload?: Json | null
          status_code?: number | null
          success?: boolean | null
          user_id: string
        }
        Update: {
          app_id?: string | null
          app_name?: string | null
          created_at?: string
          duration_ms?: number | null
          endpoint?: string
          error_message?: string | null
          id?: string
          method?: string
          request_payload?: Json | null
          response_payload?: Json | null
          status_code?: number | null
          success?: boolean | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chk_api_call_logs_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "chk_connected_apps"
            referencedColumns: ["id"]
          },
        ]
      }
      chk_chat_conversations: {
        Row: {
          created_at: string
          id: string
          metadata: Json | null
          selected_app_ids: string[] | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          metadata?: Json | null
          selected_app_ids?: string[] | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          metadata?: Json | null
          selected_app_ids?: string[] | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      chk_chat_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          metadata: Json | null
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          metadata?: Json | null
          role?: string
          user_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chk_chat_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "chk_chat_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      chk_connected_apps: {
        Row: {
          access_token: string
          api_base_url: string | null
          api_key_encrypted: string | null
          app_name: string | null
          app_type: string
          auth_scheme: string | null
          base_url: string | null
          created_at: string
          credentials: Json | null
          custom_headers: Json | null
          description: string | null
          expires_at: string | null
          id: string
          is_active: boolean
          last_connection_at: string | null
          name: string
          openapi_url: string | null
          refresh_token: string | null
          status: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          api_base_url?: string | null
          api_key_encrypted?: string | null
          app_name?: string | null
          app_type: string
          auth_scheme?: string | null
          base_url?: string | null
          created_at?: string
          credentials?: Json | null
          custom_headers?: Json | null
          description?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          last_connection_at?: string | null
          name: string
          openapi_url?: string | null
          refresh_token?: string | null
          status?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          access_token?: string
          api_base_url?: string | null
          api_key_encrypted?: string | null
          app_name?: string | null
          app_type?: string
          auth_scheme?: string | null
          base_url?: string | null
          created_at?: string
          credentials?: Json | null
          custom_headers?: Json | null
          description?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          last_connection_at?: string | null
          name?: string
          openapi_url?: string | null
          refresh_token?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      chk_user_settings: {
        Row: {
          ai_model: string
          created_at: string
          system_prompt: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_model: string
          created_at?: string
          system_prompt?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_model?: string
          created_at?: string
          system_prompt?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      chyt_elements: {
        Row: {
          accent: string | null
          code: string | null
          color: string | null
          content: string | null
          created_at: string
          d: number | null
          h: number | null
          height: number
          id: string
          is_locked: boolean
          is_visible: boolean
          kind: string | null
          name: string | null
          note: string | null
          opacity: number
          project_id: string
          rot: number | null
          rotation: number
          styles: NonNullable<Json>
          type: string
          updated_at: string
          user_id: string
          w: number | null
          width: number
          x: number
          y: number
          z: number | null
          z_index: number
        }
        ComputedFields: never
        Insert: {
          accent?: string | null
          code?: string | null
          color?: string | null
          content?: string | null
          created_at?: string
          d?: number | null
          h?: number | null
          height?: number
          id?: string
          is_locked?: boolean
          is_visible?: boolean
          kind?: string | null
          name?: string | null
          note?: string | null
          opacity?: number
          project_id: string
          rot?: number | null
          rotation?: number
          styles?: NonNullable<Json>
          type: string
          updated_at?: string
          user_id: string
          w?: number | null
          width?: number
          x?: number
          y?: number
          z?: number | null
          z_index?: number
        }
        Update: {
          accent?: string | null
          code?: string | null
          color?: string | null
          content?: string | null
          created_at?: string
          d?: number | null
          h?: number | null
          height?: number
          id?: string
          is_locked?: boolean
          is_visible?: boolean
          kind?: string | null
          name?: string | null
          note?: string | null
          opacity?: number
          project_id?: string
          rot?: number | null
          rotation?: number
          styles?: NonNullable<Json>
          type?: string
          updated_at?: string
          user_id?: string
          w?: number | null
          width?: number
          x?: number
          y?: number
          z?: number | null
          z_index?: number
        }
        Relationships: [
          {
            foreignKeyName: "chyt_elements_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "chyt_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      chyt_projects: {
        Row: {
          background: string
          created_at: string
          height: number
          id: string
          name: string | null
          photo_path: string | null
          room: string | null
          title: string
          updated_at: string
          user_id: string
          width: number
        }
        ComputedFields: never
        Insert: {
          background?: string
          created_at?: string
          height?: number
          id?: string
          name?: string | null
          photo_path?: string | null
          room?: string | null
          title: string
          updated_at?: string
          user_id: string
          width?: number
        }
        Update: {
          background?: string
          created_at?: string
          height?: number
          id?: string
          name?: string | null
          photo_path?: string | null
          room?: string | null
          title?: string
          updated_at?: string
          user_id?: string
          width?: number
        }
        Relationships: []
      }
      chyt_renders: {
        Row: {
          created_at: string
          error_message: string | null
          format: string
          id: string
          path: string | null
          project_id: string
          prompt: string | null
          render_url: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          format: string
          id?: string
          path?: string | null
          project_id: string
          prompt?: string | null
          render_url?: string | null
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          format?: string
          id?: string
          path?: string | null
          project_id?: string
          prompt?: string | null
          render_url?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chyt_renders_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "chyt_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      cml_carousels: {
        Row: {
          created_at: string
          id: string
          post_id: string | null
          slides: NonNullable<Json>
          theme: Json | null
          title: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          post_id?: string | null
          slides?: NonNullable<Json>
          theme?: Json | null
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string | null
          slides?: NonNullable<Json>
          theme?: Json | null
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      cml_comment_drafts: {
        Row: {
          author_name: string | null
          comment_text: string
          comment_urn: string | null
          created_at: string
          draft_reply: string | null
          id: string
          post_id: string | null
          status: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          author_name?: string | null
          comment_text: string
          comment_urn?: string | null
          created_at?: string
          draft_reply?: string | null
          id?: string
          post_id?: string | null
          status: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          author_name?: string | null
          comment_text?: string
          comment_urn?: string | null
          created_at?: string
          draft_reply?: string | null
          id?: string
          post_id?: string | null
          status?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      cml_ideas: {
        Row: {
          angle: string | null
          created_at: string
          hook: string | null
          id: string
          rationale: string | null
          selected: boolean | null
          tags: string[] | null
          title: string
          trend_score: number | null
          used: boolean | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          angle?: string | null
          created_at?: string
          hook?: string | null
          id?: string
          rationale?: string | null
          selected?: boolean | null
          tags?: string[] | null
          title: string
          trend_score?: number | null
          used?: boolean | null
          user_id: string
        }
        Update: {
          angle?: string | null
          created_at?: string
          hook?: string | null
          id?: string
          rationale?: string | null
          selected?: boolean | null
          tags?: string[] | null
          title?: string
          trend_score?: number | null
          used?: boolean | null
          user_id?: string
        }
        Relationships: []
      }
      cml_notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          kind: string
          meta: Json | null
          read: boolean
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          kind: string
          meta?: Json | null
          read?: boolean
          title: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          kind?: string
          meta?: Json | null
          read?: boolean
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      cml_plans: {
        Row: {
          color: string | null
          created_at: string
          description: string | null
          end_date: string | null
          id: string
          name: string
          start_date: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          id?: string
          name: string
          start_date?: string | null
          user_id: string
        }
        Update: {
          color?: string | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          id?: string
          name?: string
          start_date?: string | null
          user_id?: string
        }
        Relationships: []
      }
      cml_posts: {
        Row: {
          analytics: Json | null
          carousel_id: string | null
          content: string
          created_at: string
          hashtags: string[] | null
          hook: string | null
          id: string
          idea_id: string | null
          image_config: Json | null
          image_prompt: string | null
          image_url: string | null
          last_publish_error: string | null
          linkedin_urn: string | null
          metadata: Json | null
          plan_id: string | null
          publish_attempts: number
          published_at: string | null
          scheduled_at: string | null
          status: string
          title: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analytics?: Json | null
          carousel_id?: string | null
          content: string
          created_at?: string
          hashtags?: string[] | null
          hook?: string | null
          id?: string
          idea_id?: string | null
          image_config?: Json | null
          image_prompt?: string | null
          image_url?: string | null
          last_publish_error?: string | null
          linkedin_urn?: string | null
          metadata?: Json | null
          plan_id?: string | null
          publish_attempts?: number
          published_at?: string | null
          scheduled_at?: string | null
          status: string
          title?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          analytics?: Json | null
          carousel_id?: string | null
          content?: string
          created_at?: string
          hashtags?: string[] | null
          hook?: string | null
          id?: string
          idea_id?: string | null
          image_config?: Json | null
          image_prompt?: string | null
          image_url?: string | null
          last_publish_error?: string | null
          linkedin_urn?: string | null
          metadata?: Json | null
          plan_id?: string | null
          publish_attempts?: number
          published_at?: string | null
          scheduled_at?: string | null
          status?: string
          title?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      cml_publish_jobs: {
        Row: {
          attempts: number
          created_at: string
          finished_at: string | null
          id: string
          last_error: string | null
          max_attempts: number
          next_attempt_at: string | null
          post_id: string
          result: Json | null
          scheduled_for: string
          started_at: string | null
          status: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          finished_at?: string | null
          id?: string
          last_error?: string | null
          max_attempts?: number
          next_attempt_at?: string | null
          post_id: string
          result?: Json | null
          scheduled_for: string
          started_at?: string | null
          status: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          attempts?: number
          created_at?: string
          finished_at?: string | null
          id?: string
          last_error?: string | null
          max_attempts?: number
          next_attempt_at?: string | null
          post_id?: string
          result?: Json | null
          scheduled_for?: string
          started_at?: string | null
          status?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      cml_publish_logs: {
        Row: {
          created_at: string
          detail: Json | null
          id: string
          job_id: string | null
          level: string
          message: string
          post_id: string | null
          step: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: Json | null
          id?: string
          job_id?: string | null
          level: string
          message: string
          post_id?: string | null
          step?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          detail?: Json | null
          id?: string
          job_id?: string | null
          level?: string
          message?: string
          post_id?: string | null
          step?: string | null
          user_id?: string
        }
        Relationships: []
      }
      cml_settings: {
        Row: {
          auto_publish: boolean | null
          best_slots: Json | null
          brand_voice: string | null
          chat_model: string | null
          content_pillars: string[] | null
          created_at: string
          goals: string | null
          ideas_model: string | null
          image_model: string | null
          industry: string | null
          keywords: string[] | null
          language: string | null
          linkedin_connected: boolean | null
          linkedin_profile: Json | null
          niche: string | null
          notify_email: boolean | null
          notify_inapp: boolean | null
          onboarded: boolean | null
          personal_bio: string | null
          post_structure_pref: Json | null
          posting_frequency: string | null
          target_audience: string | null
          timezone: string | null
          tone: string | null
          updated_at: string | null
          user_id: string
          writing_model: string | null
        }
        ComputedFields: never
        Insert: {
          auto_publish?: boolean | null
          best_slots?: Json | null
          brand_voice?: string | null
          chat_model?: string | null
          content_pillars?: string[] | null
          created_at?: string
          goals?: string | null
          ideas_model?: string | null
          image_model?: string | null
          industry?: string | null
          keywords?: string[] | null
          language?: string | null
          linkedin_connected?: boolean | null
          linkedin_profile?: Json | null
          niche?: string | null
          notify_email?: boolean | null
          notify_inapp?: boolean | null
          onboarded?: boolean | null
          personal_bio?: string | null
          post_structure_pref?: Json | null
          posting_frequency?: string | null
          target_audience?: string | null
          timezone?: string | null
          tone?: string | null
          updated_at?: string | null
          user_id: string
          writing_model?: string | null
        }
        Update: {
          auto_publish?: boolean | null
          best_slots?: Json | null
          brand_voice?: string | null
          chat_model?: string | null
          content_pillars?: string[] | null
          created_at?: string
          goals?: string | null
          ideas_model?: string | null
          image_model?: string | null
          industry?: string | null
          keywords?: string[] | null
          language?: string | null
          linkedin_connected?: boolean | null
          linkedin_profile?: Json | null
          niche?: string | null
          notify_email?: boolean | null
          notify_inapp?: boolean | null
          onboarded?: boolean | null
          personal_bio?: string | null
          post_structure_pref?: Json | null
          posting_frequency?: string | null
          target_audience?: string | null
          timezone?: string | null
          tone?: string | null
          updated_at?: string | null
          user_id?: string
          writing_model?: string | null
        }
        Relationships: []
      }
      cml_trends: {
        Row: {
          created_at: string
          id: string
          keywords: string[] | null
          published_at: string | null
          score: number
          source: string
          summary: string | null
          title: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          keywords?: string[] | null
          published_at?: string | null
          score?: number
          source: string
          summary?: string | null
          title: string
          url?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          keywords?: string[] | null
          published_at?: string | null
          score?: number
          source?: string
          summary?: string | null
          title?: string
          url?: string | null
        }
        Relationships: []
      }
      cml_visuals: {
        Row: {
          aspect_ratio: string
          created_at: string
          id: string
          image_url: string
          metadata: NonNullable<Json>
          post_id: string | null
          prompt: string
          provider: string
          revised_prompt: string | null
          storage_path: string | null
          style: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aspect_ratio: string
          created_at?: string
          id?: string
          image_url: string
          metadata?: NonNullable<Json>
          post_id?: string | null
          prompt: string
          provider: string
          revised_prompt?: string | null
          storage_path?: string | null
          style: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          aspect_ratio?: string
          created_at?: string
          id?: string
          image_url?: string
          metadata?: NonNullable<Json>
          post_id?: string | null
          prompt?: string
          provider?: string
          revised_prompt?: string | null
          storage_path?: string | null
          style?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      contact_list_members: {
        Row: {
          contact_id: string
          created_at: string
          id: string
          list_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          created_at?: string
          id?: string
          list_id: string
          user_id: string
        }
        Update: {
          contact_id?: string
          created_at?: string
          id?: string
          list_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_list_members_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_list_members_list_id_fkey"
            columns: ["list_id"]
            isOneToOne: false
            referencedRelation: "contact_lists"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_lists: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      contacts: {
        Row: {
          champs: NonNullable<Json>
          created_at: string
          email: string
          entreprise: string | null
          id: string
          nom: string | null
          prenom: string | null
          statut: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          champs?: NonNullable<Json>
          created_at?: string
          email: string
          entreprise?: string | null
          id?: string
          nom?: string | null
          prenom?: string | null
          statut: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          champs?: NonNullable<Json>
          created_at?: string
          email?: string
          entreprise?: string | null
          id?: string
          nom?: string | null
          prenom?: string | null
          statut?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      crm_activities: {
        Row: {
          completed_at: string | null
          content: string | null
          created_at: string
          duration_minutes: number | null
          external_id: string | null
          external_url: string | null
          id: string
          location: string | null
          metadata: Json | null
          opportunity_id: string | null
          priority: string
          scheduled_at: string | null
          status: string
          title: string
          type: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          content?: string | null
          created_at?: string
          duration_minutes?: number | null
          external_id?: string | null
          external_url?: string | null
          id?: string
          location?: string | null
          metadata?: Json | null
          opportunity_id?: string | null
          priority: string
          scheduled_at?: string | null
          status: string
          title: string
          type: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          completed_at?: string | null
          content?: string | null
          created_at?: string
          duration_minutes?: number | null
          external_id?: string | null
          external_url?: string | null
          id?: string
          location?: string | null
          metadata?: Json | null
          opportunity_id?: string | null
          priority?: string
          scheduled_at?: string | null
          status?: string
          title?: string
          type?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      crm_audit_logs: {
        Row: {
          action: string
          created_at: string
          details: NonNullable<Json>
          entity: string | null
          entity_id: string | null
          id: string
          opportunity_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: NonNullable<Json>
          entity?: string | null
          entity_id?: string | null
          id?: string
          opportunity_id?: string | null
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          details?: NonNullable<Json>
          entity?: string | null
          entity_id?: string | null
          id?: string
          opportunity_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      crm_closing_checklists: {
        Row: {
          category: string
          created_at: string
          description: string | null
          due_date: string | null
          id: string
          opportunity_id: string
          order_index: number
          priority: string
          source: string | null
          status: string
          title: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          opportunity_id: string
          order_index?: number
          priority: string
          source?: string | null
          status: string
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          opportunity_id?: string
          order_index?: number
          priority?: string
          source?: string | null
          status?: string
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      crm_contacts: {
        Row: {
          created_at: string
          email: string | null
          id: string
          influence: string | null
          is_decision_maker: boolean | null
          name: string
          notes: string | null
          opportunity_id: string | null
          phone: string | null
          role: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          influence?: string | null
          is_decision_maker?: boolean | null
          name: string
          notes?: string | null
          opportunity_id?: string | null
          phone?: string | null
          role?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          influence?: string | null
          is_decision_maker?: boolean | null
          name?: string
          notes?: string | null
          opportunity_id?: string | null
          phone?: string | null
          role?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      crm_notifications: {
        Row: {
          app: string
          body: string | null
          created_at: string
          href: string | null
          id: string
          opportunity_id: string | null
          read: boolean
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          app: string
          body?: string | null
          created_at?: string
          href?: string | null
          id?: string
          opportunity_id?: string | null
          read?: boolean
          title: string
          type: string
          user_id: string
        }
        Update: {
          app?: string
          body?: string | null
          created_at?: string
          href?: string | null
          id?: string
          opportunity_id?: string | null
          read?: boolean
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      crm_opportunities: {
        Row: {
          ai_summary: string | null
          closing_score: number | null
          company: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string
          currency: string | null
          description: string | null
          doc_id: string | null
          doc_url: string | null
          drive_folder_id: string | null
          drive_folder_url: string | null
          expected_close_date: string | null
          health_score: number | null
          id: string
          last_ai_analysis_at: string | null
          name: string
          next_actions: Json | null
          priority: string | null
          probability: number | null
          risks: Json | null
          sheet_id: string | null
          sheet_url: string | null
          stage: string
          strengths: Json | null
          tags: string[] | null
          tasks_list_id: string | null
          updated_at: string | null
          user_id: string
          value_amount: number | null
        }
        ComputedFields: never
        Insert: {
          ai_summary?: string | null
          closing_score?: number | null
          company?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          currency?: string | null
          description?: string | null
          doc_id?: string | null
          doc_url?: string | null
          drive_folder_id?: string | null
          drive_folder_url?: string | null
          expected_close_date?: string | null
          health_score?: number | null
          id?: string
          last_ai_analysis_at?: string | null
          name: string
          next_actions?: Json | null
          priority?: string | null
          probability?: number | null
          risks?: Json | null
          sheet_id?: string | null
          sheet_url?: string | null
          stage: string
          strengths?: Json | null
          tags?: string[] | null
          tasks_list_id?: string | null
          updated_at?: string | null
          user_id: string
          value_amount?: number | null
        }
        Update: {
          ai_summary?: string | null
          closing_score?: number | null
          company?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          currency?: string | null
          description?: string | null
          doc_id?: string | null
          doc_url?: string | null
          drive_folder_id?: string | null
          drive_folder_url?: string | null
          expected_close_date?: string | null
          health_score?: number | null
          id?: string
          last_ai_analysis_at?: string | null
          name?: string
          next_actions?: Json | null
          priority?: string | null
          probability?: number | null
          risks?: Json | null
          sheet_id?: string | null
          sheet_url?: string | null
          stage?: string
          strengths?: Json | null
          tags?: string[] | null
          tasks_list_id?: string | null
          updated_at?: string | null
          user_id?: string
          value_amount?: number | null
        }
        Relationships: []
      }
      crm_saved_insights: {
        Row: {
          created_at: string
          id: string
          kind: string
          payload: NonNullable<Json>
          summary: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind: string
          payload?: NonNullable<Json>
          summary?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          payload?: NonNullable<Json>
          summary?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      csl_carousels: {
        Row: {
          created_at: string
          error: string | null
          id: string
          idea: string | null
          settings: NonNullable<Json>
          sources: NonNullable<Json>
          status: string
          title: string
          topic: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          id?: string
          idea?: string | null
          settings?: NonNullable<Json>
          sources?: NonNullable<Json>
          status: string
          title: string
          topic: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          error?: string | null
          id?: string
          idea?: string | null
          settings?: NonNullable<Json>
          sources?: NonNullable<Json>
          status?: string
          title?: string
          topic?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      csl_slides: {
        Row: {
          body: string | null
          carousel_id: string
          created_at: string
          headline: string | null
          id: string
          image_url: string | null
          position: number
          role: string | null
          status: string
          user_id: string
          visual_prompt: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          carousel_id: string
          created_at?: string
          headline?: string | null
          id?: string
          image_url?: string | null
          position?: number
          role?: string | null
          status: string
          user_id: string
          visual_prompt?: string | null
        }
        Update: {
          body?: string | null
          carousel_id?: string
          created_at?: string
          headline?: string | null
          id?: string
          image_url?: string | null
          position?: number
          role?: string | null
          status?: string
          user_id?: string
          visual_prompt?: string | null
        }
        Relationships: []
      }
      cv_messages: {
        Row: {
          content: string
          created_at: string | null
          data: Json | null
          id: string
          role: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          data?: Json | null
          id?: string
          role: string
          user_id?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          data?: Json | null
          id?: string
          role?: string
          user_id?: string | null
        }
        Relationships: []
      }
      cv_sales: {
        Row: {
          amount: number
          created_at: string | null
          customer_name: string
          id: string
          odoo_order_id: number | null
          product_name: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string | null
          customer_name: string
          id?: string
          odoo_order_id?: number | null
          product_name: string
          user_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string | null
          customer_name?: string
          id?: string
          odoo_order_id?: number | null
          product_name?: string
          user_id?: string | null
        }
        Relationships: []
      }
      cv_session_state: {
        Row: {
          config_id: number | null
          session_id: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          config_id?: number | null
          session_id?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          config_id?: number | null
          session_id?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      diffusion_workflow_executions: {
        Row: {
          created_at: string
          current_node_id: string | null
          ended_at: string | null
          error_message: string | null
          execution_logs: NonNullable<Json>
          history: Json | null
          id: string
          last_executed_at: string | null
          next_evaluation_at: string | null
          output_data: NonNullable<Json>
          recipient: string | null
          recipient_data: Json | null
          started_at: string
          status: string
          step_results: NonNullable<Json>
          trigger_source: string
          updated_at: string | null
          user_id: string
          workflow_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_node_id?: string | null
          ended_at?: string | null
          error_message?: string | null
          execution_logs?: NonNullable<Json>
          history?: Json | null
          id?: string
          last_executed_at?: string | null
          next_evaluation_at?: string | null
          output_data?: NonNullable<Json>
          recipient?: string | null
          recipient_data?: Json | null
          started_at?: string
          status?: string
          step_results?: NonNullable<Json>
          trigger_source: string
          updated_at?: string | null
          user_id: string
          workflow_id: string
        }
        Update: {
          created_at?: string
          current_node_id?: string | null
          ended_at?: string | null
          error_message?: string | null
          execution_logs?: NonNullable<Json>
          history?: Json | null
          id?: string
          last_executed_at?: string | null
          next_evaluation_at?: string | null
          output_data?: NonNullable<Json>
          recipient?: string | null
          recipient_data?: Json | null
          started_at?: string
          status?: string
          step_results?: NonNullable<Json>
          trigger_source?: string
          updated_at?: string | null
          user_id?: string
          workflow_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "diffusion_workflow_executions_workflow_id_fkey"
            columns: ["workflow_id"]
            isOneToOne: false
            referencedRelation: "diffusion_workflows"
            referencedColumns: ["id"]
          },
        ]
      }
      diffusion_workflows: {
        Row: {
          contact_list_id: string | null
          created_at: string
          description: string | null
          graph: Json | null
          id: string
          is_active: boolean
          name: string
          nodes: NonNullable<Json>
          status: string | null
          trigger_config: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_list_id?: string | null
          created_at?: string
          description?: string | null
          graph?: Json | null
          id?: string
          is_active?: boolean
          name: string
          nodes?: NonNullable<Json>
          status?: string | null
          trigger_config?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          contact_list_id?: string | null
          created_at?: string
          description?: string | null
          graph?: Json | null
          id?: string
          is_active?: boolean
          name?: string
          nodes?: NonNullable<Json>
          status?: string | null
          trigger_config?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      dna_brands: {
        Row: {
          brief: string | null
          colors: Json | null
          created_at: string | null
          dna: Json | null
          id: string
          kit: Json | null
          layout: string | null
          logo_url: string | null
          name: string
          typography: Json | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          brief?: string | null
          colors?: Json | null
          created_at?: string | null
          dna?: Json | null
          id?: string
          kit?: Json | null
          layout?: string | null
          logo_url?: string | null
          name: string
          typography?: Json | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          brief?: string | null
          colors?: Json | null
          created_at?: string | null
          dna?: Json | null
          id?: string
          kit?: Json | null
          layout?: string | null
          logo_url?: string | null
          name?: string
          typography?: Json | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      dpl_ai_generated_images: {
        Row: {
          aspect_ratio: string | null
          brand_palette_injected: boolean | null
          created_at: string
          creativity_score: number | null
          details_score: number | null
          engine: string
          error_message: string | null
          generation_time_ms: number | null
          id: string
          image_url: string | null
          inserted_into_section: boolean | null
          is_transparent_asset: boolean | null
          metadata: Json | null
          model_id: string | null
          model_name: string | null
          negative_prompt: string | null
          project_id: string | null
          prompt: string
          resolution: string | null
          section_id: string | null
          status: string
          style_preset: string | null
          thumbnail_url: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aspect_ratio?: string | null
          brand_palette_injected?: boolean | null
          created_at?: string
          creativity_score?: number | null
          details_score?: number | null
          engine: string
          error_message?: string | null
          generation_time_ms?: number | null
          id?: string
          image_url?: string | null
          inserted_into_section?: boolean | null
          is_transparent_asset?: boolean | null
          metadata?: Json | null
          model_id?: string | null
          model_name?: string | null
          negative_prompt?: string | null
          project_id?: string | null
          prompt: string
          resolution?: string | null
          section_id?: string | null
          status?: string
          style_preset?: string | null
          thumbnail_url?: string | null
          user_id: string
        }
        Update: {
          aspect_ratio?: string | null
          brand_palette_injected?: boolean | null
          created_at?: string
          creativity_score?: number | null
          details_score?: number | null
          engine?: string
          error_message?: string | null
          generation_time_ms?: number | null
          id?: string
          image_url?: string | null
          inserted_into_section?: boolean | null
          is_transparent_asset?: boolean | null
          metadata?: Json | null
          model_id?: string | null
          model_name?: string | null
          negative_prompt?: string | null
          project_id?: string | null
          prompt?: string
          resolution?: string | null
          section_id?: string | null
          status?: string
          style_preset?: string | null
          thumbnail_url?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dpl_ai_generated_images_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "dpl_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dpl_ai_generated_images_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "dpl_project_sections"
            referencedColumns: ["id"]
          },
        ]
      }
      dpl_project_code_files: {
        Row: {
          content: string
          created_at: string
          file_name: string
          file_type: string
          id: string
          project_id: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          file_name: string
          file_type: string
          id?: string
          project_id: string
          updated_at?: string
          version?: number
        }
        Update: {
          content?: string
          created_at?: string
          file_name?: string
          file_type?: string
          id?: string
          project_id?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "dpl_project_code_files_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "dpl_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      dpl_project_sections: {
        Row: {
          badge_label: string | null
          bounding_box: Json | null
          computed_styles: Json | null
          created_at: string
          dom_selector: string | null
          id: string
          is_active: boolean | null
          name: string
          project_id: string
          raw_css: string | null
          raw_html: string
          section_index: number
          section_key: string
          thumbnail_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          badge_label?: string | null
          bounding_box?: Json | null
          computed_styles?: Json | null
          created_at?: string
          dom_selector?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          project_id: string
          raw_css?: string | null
          raw_html: string
          section_index?: number
          section_key: string
          thumbnail_url?: string | null
          updated_at?: string
        }
        Update: {
          badge_label?: string | null
          bounding_box?: Json | null
          computed_styles?: Json | null
          created_at?: string
          dom_selector?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          project_id?: string
          raw_css?: string | null
          raw_html?: string
          section_index?: number
          section_key?: string
          thumbnail_url?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dpl_project_sections_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "dpl_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      dpl_projects: {
        Row: {
          analysis_progress: number | null
          brand_identity: Json | null
          color_palette: Json | null
          created_at: string
          current_device: string | null
          custom_domain: string | null
          deployment_status: string
          deployment_url: string | null
          description: string | null
          detected_theme: string | null
          elements_count: number | null
          favicon_url: string | null
          id: string
          is_published: boolean | null
          logo_url: string | null
          name: string
          pages_count: number | null
          pipeline_stage: string | null
          sections_count: number | null
          source_url: string | null
          status: string | null
          target_url: string | null
          thumbnail_url: string | null
          typography: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analysis_progress?: number | null
          brand_identity?: Json | null
          color_palette?: Json | null
          created_at?: string
          current_device?: string | null
          custom_domain?: string | null
          deployment_status?: string
          deployment_url?: string | null
          description?: string | null
          detected_theme?: string | null
          elements_count?: number | null
          favicon_url?: string | null
          id?: string
          is_published?: boolean | null
          logo_url?: string | null
          name: string
          pages_count?: number | null
          pipeline_stage?: string | null
          sections_count?: number | null
          source_url?: string | null
          status?: string | null
          target_url?: string | null
          thumbnail_url?: string | null
          typography?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          analysis_progress?: number | null
          brand_identity?: Json | null
          color_palette?: Json | null
          created_at?: string
          current_device?: string | null
          custom_domain?: string | null
          deployment_status?: string
          deployment_url?: string | null
          description?: string | null
          detected_theme?: string | null
          elements_count?: number | null
          favicon_url?: string | null
          id?: string
          is_published?: boolean | null
          logo_url?: string | null
          name?: string
          pages_count?: number | null
          pipeline_stage?: string | null
          sections_count?: number | null
          source_url?: string | null
          status?: string | null
          target_url?: string | null
          thumbnail_url?: string | null
          typography?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      dpl_scraping_runs: {
        Row: {
          created_at: string
          detected_fonts: Json | null
          dom_elements_count: number | null
          error_message: string | null
          extracted_colors: Json | null
          http_status: number | null
          id: string
          load_time_ms: number | null
          logs: Json | null
          project_id: string
          screenshot_hd_url: string | null
          screenshot_mobile_url: string | null
          status: string
          target_url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detected_fonts?: Json | null
          dom_elements_count?: number | null
          error_message?: string | null
          extracted_colors?: Json | null
          http_status?: number | null
          id?: string
          load_time_ms?: number | null
          logs?: Json | null
          project_id: string
          screenshot_hd_url?: string | null
          screenshot_mobile_url?: string | null
          status?: string
          target_url: string
        }
        Update: {
          created_at?: string
          detected_fonts?: Json | null
          dom_elements_count?: number | null
          error_message?: string | null
          extracted_colors?: Json | null
          http_status?: number | null
          id?: string
          load_time_ms?: number | null
          logs?: Json | null
          project_id?: string
          screenshot_hd_url?: string | null
          screenshot_mobile_url?: string | null
          status?: string
          target_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "dpl_scraping_runs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "dpl_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      dpl_studio_modifications: {
        Row: {
          created_at: string
          element_type: string | null
          highlight_zone: Json | null
          id: string
          mode: string
          patched_html: string | null
          previous_html: string | null
          project_id: string
          prompt: string | null
          section_id: string | null
          status: string
          target_selector: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          element_type?: string | null
          highlight_zone?: Json | null
          id?: string
          mode: string
          patched_html?: string | null
          previous_html?: string | null
          project_id: string
          prompt?: string | null
          section_id?: string | null
          status?: string
          target_selector?: string | null
        }
        Update: {
          created_at?: string
          element_type?: string | null
          highlight_zone?: Json | null
          id?: string
          mode?: string
          patched_html?: string | null
          previous_html?: string | null
          project_id?: string
          prompt?: string | null
          section_id?: string | null
          status?: string
          target_selector?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dpl_studio_modifications_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "dpl_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dpl_studio_modifications_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "dpl_project_sections"
            referencedColumns: ["id"]
          },
        ]
      }
      dyap_presentations: {
        Row: {
          created_at: string
          description: string | null
          id: string
          pdf_url: string | null
          slide_data: Json | null
          source_file_name: string | null
          source_file_url: string | null
          status: string
          title: string
          updated_at: string | null
          user_id: string
          version: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          pdf_url?: string | null
          slide_data?: Json | null
          source_file_name?: string | null
          source_file_url?: string | null
          status: string
          title: string
          updated_at?: string | null
          user_id: string
          version?: number
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          pdf_url?: string | null
          slide_data?: Json | null
          source_file_name?: string | null
          source_file_url?: string | null
          status?: string
          title?: string
          updated_at?: string | null
          user_id?: string
          version?: number
        }
        Relationships: []
      }
      dyap_settings: {
        Row: {
          analysis_level: string
          created_at: string
          custom_colors: Json | null
          id: string
          language: string
          theme: string
          tone: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analysis_level: string
          created_at?: string
          custom_colors?: Json | null
          id?: string
          language: string
          theme: string
          tone: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          analysis_level?: string
          created_at?: string
          custom_colors?: Json | null
          id?: string
          language?: string
          theme?: string
          tone?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      eco_chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          metadata: NonNullable<Json>
          node_id: string | null
          process_id: string
          role: Database["public"]["Enums"]["eco_message_role"]
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          node_id?: string | null
          process_id: string
          role?: Database["public"]["Enums"]["eco_message_role"]
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          node_id?: string | null
          process_id?: string
          role?: Database["public"]["Enums"]["eco_message_role"]
        }
        Relationships: [
          {
            foreignKeyName: "eco_chat_messages_node_id_fkey"
            columns: ["node_id"]
            isOneToOne: false
            referencedRelation: "eco_process_nodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "eco_chat_messages_process_id_fkey"
            columns: ["process_id"]
            isOneToOne: false
            referencedRelation: "eco_processes"
            referencedColumns: ["id"]
          },
        ]
      }
      eco_clarifications: {
        Row: {
          actors: NonNullable<Json>
          cost_drivers: NonNullable<Json>
          created_at: string
          id: string
          process_id: string
          rework_rate_percent: number
          tools: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actors?: NonNullable<Json>
          cost_drivers?: NonNullable<Json>
          created_at?: string
          id?: string
          process_id: string
          rework_rate_percent?: number
          tools?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          actors?: NonNullable<Json>
          cost_drivers?: NonNullable<Json>
          created_at?: string
          id?: string
          process_id?: string
          rework_rate_percent?: number
          tools?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "eco_clarifications_process_id_fkey"
            columns: ["process_id"]
            isOneToOne: false
            referencedRelation: "eco_processes"
            referencedColumns: ["id"]
          },
        ]
      }
      eco_clients: {
        Row: {
          contact_email: string | null
          created_at: string
          id: string
          industry: string | null
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_email?: string | null
          created_at?: string
          id?: string
          industry?: string | null
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          contact_email?: string | null
          created_at?: string
          id?: string
          industry?: string | null
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      eco_process_edges: {
        Row: {
          condition: string | null
          created_at: string
          id: string
          is_to_be: boolean
          label: string | null
          process_id: string
          source_node_id: string
          target_node_id: string
        }
        ComputedFields: never
        Insert: {
          condition?: string | null
          created_at?: string
          id?: string
          is_to_be?: boolean
          label?: string | null
          process_id: string
          source_node_id: string
          target_node_id: string
        }
        Update: {
          condition?: string | null
          created_at?: string
          id?: string
          is_to_be?: boolean
          label?: string | null
          process_id?: string
          source_node_id?: string
          target_node_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "eco_process_edges_process_id_fkey"
            columns: ["process_id"]
            isOneToOne: false
            referencedRelation: "eco_processes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "eco_process_edges_source_node_id_fkey"
            columns: ["source_node_id"]
            isOneToOne: false
            referencedRelation: "eco_process_nodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "eco_process_edges_target_node_id_fkey"
            columns: ["target_node_id"]
            isOneToOne: false
            referencedRelation: "eco_process_nodes"
            referencedColumns: ["id"]
          },
        ]
      }
      eco_process_nodes: {
        Row: {
          action_type: Database["public"]["Enums"]["eco_action_type"]
          assigned_role: string | null
          color_code: Database["public"]["Enums"]["eco_color_code"]
          confidence_score: number
          created_at: string
          cycle_time_minutes: number
          hourly_cost: number
          id: string
          is_automated: boolean
          is_to_be: boolean
          label: string
          metadata: NonNullable<Json>
          position_x: number
          position_y: number
          process_id: string
          updated_at: string
          wait_time_minutes: number
        }
        ComputedFields: never
        Insert: {
          action_type?: Database["public"]["Enums"]["eco_action_type"]
          assigned_role?: string | null
          color_code?: Database["public"]["Enums"]["eco_color_code"]
          confidence_score?: number
          created_at?: string
          cycle_time_minutes?: number
          hourly_cost?: number
          id?: string
          is_automated?: boolean
          is_to_be?: boolean
          label: string
          metadata?: NonNullable<Json>
          position_x?: number
          position_y?: number
          process_id: string
          updated_at?: string
          wait_time_minutes?: number
        }
        Update: {
          action_type?: Database["public"]["Enums"]["eco_action_type"]
          assigned_role?: string | null
          color_code?: Database["public"]["Enums"]["eco_color_code"]
          confidence_score?: number
          created_at?: string
          cycle_time_minutes?: number
          hourly_cost?: number
          id?: string
          is_automated?: boolean
          is_to_be?: boolean
          label?: string
          metadata?: NonNullable<Json>
          position_x?: number
          position_y?: number
          process_id?: string
          updated_at?: string
          wait_time_minutes?: number
        }
        Relationships: [
          {
            foreignKeyName: "eco_process_nodes_process_id_fkey"
            columns: ["process_id"]
            isOneToOne: false
            referencedRelation: "eco_processes"
            referencedColumns: ["id"]
          },
        ]
      }
      eco_process_skills: {
        Row: {
          impact_weight: number | null
          is_active: boolean
          process_id: string
          skill_id: string
        }
        ComputedFields: never
        Insert: {
          impact_weight?: number | null
          is_active?: boolean
          process_id: string
          skill_id: string
        }
        Update: {
          impact_weight?: number | null
          is_active?: boolean
          process_id?: string
          skill_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "eco_process_skills_process_id_fkey"
            columns: ["process_id"]
            isOneToOne: false
            referencedRelation: "eco_processes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "eco_process_skills_skill_id_fkey"
            columns: ["skill_id"]
            isOneToOne: false
            referencedRelation: "eco_skills"
            referencedColumns: ["id"]
          },
        ]
      }
      eco_processes: {
        Row: {
          annual_volume: number
          clarification_questions: NonNullable<Json>
          client_id: string | null
          created_at: string
          currency: string
          department: string | null
          description: string | null
          hourly_cost_default: number
          id: string
          lab_ecosystem: Json | null
          raw_input: string | null
          reference: string | null
          status: Database["public"]["Enums"]["eco_mission_status"]
          target_kpi: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          annual_volume?: number
          clarification_questions?: NonNullable<Json>
          client_id?: string | null
          created_at?: string
          currency?: string
          department?: string | null
          description?: string | null
          hourly_cost_default?: number
          id?: string
          lab_ecosystem?: Json | null
          raw_input?: string | null
          reference?: string | null
          status?: Database["public"]["Enums"]["eco_mission_status"]
          target_kpi?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          annual_volume?: number
          clarification_questions?: NonNullable<Json>
          client_id?: string | null
          created_at?: string
          currency?: string
          department?: string | null
          description?: string | null
          hourly_cost_default?: number
          id?: string
          lab_ecosystem?: Json | null
          raw_input?: string | null
          reference?: string | null
          status?: Database["public"]["Enums"]["eco_mission_status"]
          target_kpi?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "eco_processes_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "eco_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      eco_round_up_solutions: {
        Row: {
          capacity_revenue_potential: number
          capacity_unlocked_hours_annual: number
          created_at: string
          cycle_time_reduction_percent: number
          decisions_traceability: NonNullable<Json>
          executive_summary: string
          hard_cash_savings_annual: number
          id: string
          implementation_cost: number
          payback_days: number
          phases: NonNullable<Json>
          process_id: string
          velocity_market_gain: string | null
        }
        ComputedFields: never
        Insert: {
          capacity_revenue_potential?: number
          capacity_unlocked_hours_annual?: number
          created_at?: string
          cycle_time_reduction_percent?: number
          decisions_traceability?: NonNullable<Json>
          executive_summary: string
          hard_cash_savings_annual?: number
          id?: string
          implementation_cost?: number
          payback_days?: number
          phases?: NonNullable<Json>
          process_id: string
          velocity_market_gain?: string | null
        }
        Update: {
          capacity_revenue_potential?: number
          capacity_unlocked_hours_annual?: number
          created_at?: string
          cycle_time_reduction_percent?: number
          decisions_traceability?: NonNullable<Json>
          executive_summary?: string
          hard_cash_savings_annual?: number
          id?: string
          implementation_cost?: number
          payback_days?: number
          phases?: NonNullable<Json>
          process_id?: string
          velocity_market_gain?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "eco_round_up_solutions_process_id_fkey"
            columns: ["process_id"]
            isOneToOne: false
            referencedRelation: "eco_processes"
            referencedColumns: ["id"]
          },
        ]
      }
      eco_skills: {
        Row: {
          category: string
          code: string
          created_at: string
          description: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          category: string
          code: string
          created_at?: string
          description: string
          id?: string
          name: string
        }
        Update: {
          category?: string
          code?: string
          created_at?: string
          description?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      edm_methodologies: {
        Row: {
          category: string | null
          content: string | null
          created_at: string | null
          description: string
          id: string
          is_active: boolean | null
          is_custom: boolean
          is_default: boolean
          name: string
          phases: NonNullable<Json>
          priority: number | null
          title: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          content?: string | null
          created_at?: string | null
          description: string
          id?: string
          is_active?: boolean | null
          is_custom?: boolean
          is_default?: boolean
          name: string
          phases?: NonNullable<Json>
          priority?: number | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          category?: string | null
          content?: string | null
          created_at?: string | null
          description?: string
          id?: string
          is_active?: boolean | null
          is_custom?: boolean
          is_default?: boolean
          name?: string
          phases?: NonNullable<Json>
          priority?: number | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      edm_settings: {
        Row: {
          created_at: string | null
          depth: string
          language: string
          model: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          depth?: string
          language?: string
          model?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          depth?: string
          language?: string
          model?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      edm_studies: {
        Row: {
          analysis: Json | null
          brief: string | null
          competitors: string[] | null
          content: Json | null
          created_at: string | null
          error: string | null
          id: string
          logs: Json | null
          model: string | null
          notes: string | null
          progress: number | null
          report: Json | null
          sector: string
          sources: Json | null
          status: string
          subject: string
          summary: string | null
          target: string
          title: string | null
          updated_at: string | null
          user_id: string | null
          zone: string
        }
        ComputedFields: never
        Insert: {
          analysis?: Json | null
          brief?: string | null
          competitors?: string[] | null
          content?: Json | null
          created_at?: string | null
          error?: string | null
          id?: string
          logs?: Json | null
          model?: string | null
          notes?: string | null
          progress?: number | null
          report?: Json | null
          sector: string
          sources?: Json | null
          status?: string
          subject: string
          summary?: string | null
          target: string
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
          zone: string
        }
        Update: {
          analysis?: Json | null
          brief?: string | null
          competitors?: string[] | null
          content?: Json | null
          created_at?: string | null
          error?: string | null
          id?: string
          logs?: Json | null
          model?: string | null
          notes?: string | null
          progress?: number | null
          report?: Json | null
          sector?: string
          sources?: Json | null
          status?: string
          subject?: string
          summary?: string | null
          target?: string
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
          zone?: string
        }
        Relationships: []
      }
      fl_activity_log: {
        Row: {
          action: string
          created_at: string
          details: NonNullable<Json>
          entity_id: string
          entity_type: string
          id: string
          kind: string | null
          message: string | null
          metadata: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: NonNullable<Json>
          entity_id: string
          entity_type: string
          id?: string
          kind?: string | null
          message?: string | null
          metadata?: Json | null
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          details?: NonNullable<Json>
          entity_id?: string
          entity_type?: string
          id?: string
          kind?: string | null
          message?: string | null
          metadata?: Json | null
          user_id?: string
        }
        Relationships: []
      }
      fl_ai_conversations: {
        Row: {
          created_at: string
          entity_id: string | null
          entity_type: string | null
          id: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      fl_ai_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          metadata: NonNullable<Json>
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          role: string
          user_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fl_ai_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "fl_ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      fl_candidate_duplicates: {
        Row: {
          candidate_id: string | null
          created_at: string
          duplicate_id: string | null
          duplicate_of: string | null
          id: string
          match_reasons: NonNullable<Json>
          reasons: string[] | null
          resolved: boolean | null
          resolved_at: string | null
          similarity: number | null
          similarity_score: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          candidate_id?: string | null
          created_at?: string
          duplicate_id?: string | null
          duplicate_of?: string | null
          id?: string
          match_reasons?: NonNullable<Json>
          reasons?: string[] | null
          resolved?: boolean | null
          resolved_at?: string | null
          similarity?: number | null
          similarity_score?: number
          user_id: string
        }
        Update: {
          candidate_id?: string | null
          created_at?: string
          duplicate_id?: string | null
          duplicate_of?: string | null
          id?: string
          match_reasons?: NonNullable<Json>
          reasons?: string[] | null
          resolved?: boolean | null
          resolved_at?: string | null
          similarity?: number | null
          similarity_score?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fl_candidate_duplicates_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "fl_candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      fl_candidate_emails: {
        Row: {
          body: string
          candidate_id: string | null
          created_at: string
          error: string | null
          id: string
          job_id: string | null
          kind: string | null
          metadata: NonNullable<Json>
          provider: string | null
          provider_message_id: string | null
          sent_at: string | null
          status: string
          subject: string
          to_email: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          candidate_id?: string | null
          created_at?: string
          error?: string | null
          id?: string
          job_id?: string | null
          kind?: string | null
          metadata?: NonNullable<Json>
          provider?: string | null
          provider_message_id?: string | null
          sent_at?: string | null
          status: string
          subject: string
          to_email?: string | null
          user_id: string
        }
        Update: {
          body?: string
          candidate_id?: string | null
          created_at?: string
          error?: string | null
          id?: string
          job_id?: string | null
          kind?: string | null
          metadata?: NonNullable<Json>
          provider?: string | null
          provider_message_id?: string | null
          sent_at?: string | null
          status?: string
          subject?: string
          to_email?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fl_candidate_emails_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "fl_candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      fl_candidate_job_matches: {
        Row: {
          application_date: string | null
          applied_by: string
          candidate_id: string | null
          created_at: string
          feedback: string | null
          gaps: string[] | null
          id: string
          interview_date: string | null
          job_id: string | null
          match_details: NonNullable<Json>
          notes: string | null
          reasoning: string | null
          score: number
          score_breakdown: Json | null
          stage: string
          stage_notes: string | null
          stage_updated_at: string | null
          status: string
          strengths: string[] | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          application_date?: string | null
          applied_by: string
          candidate_id?: string | null
          created_at?: string
          feedback?: string | null
          gaps?: string[] | null
          id?: string
          interview_date?: string | null
          job_id?: string | null
          match_details?: NonNullable<Json>
          notes?: string | null
          reasoning?: string | null
          score?: number
          score_breakdown?: Json | null
          stage: string
          stage_notes?: string | null
          stage_updated_at?: string | null
          status: string
          strengths?: string[] | null
          updated_at?: string
          user_id: string
        }
        Update: {
          application_date?: string | null
          applied_by?: string
          candidate_id?: string | null
          created_at?: string
          feedback?: string | null
          gaps?: string[] | null
          id?: string
          interview_date?: string | null
          job_id?: string | null
          match_details?: NonNullable<Json>
          notes?: string | null
          reasoning?: string | null
          score?: number
          score_breakdown?: Json | null
          stage?: string
          stage_notes?: string | null
          stage_updated_at?: string | null
          status?: string
          strengths?: string[] | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fl_candidate_job_matches_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "fl_candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fl_candidate_job_matches_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "fl_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      fl_candidates: {
        Row: {
          ai_analysis: NonNullable<Json>
          available: boolean
          certifications: NonNullable<Json>
          created_at: string
          desired_roles: NonNullable<Json>
          educations: NonNullable<Json>
          email: string | null
          experiences: NonNullable<Json>
          full_name: string
          headline: string | null
          id: string
          languages: NonNullable<Json>
          links: NonNullable<Json>
          location: string | null
          phone: string | null
          rating: number | null
          raw_cv: string | null
          seniority: string | null
          skills: NonNullable<Json>
          soft_skills: NonNullable<Json>
          source: string
          source_ref: string | null
          status: string
          summary: string | null
          updated_at: string
          user_id: string
          years_experience: number | null
        }
        ComputedFields: never
        Insert: {
          ai_analysis?: NonNullable<Json>
          available?: boolean
          certifications?: NonNullable<Json>
          created_at?: string
          desired_roles?: NonNullable<Json>
          educations?: NonNullable<Json>
          email?: string | null
          experiences?: NonNullable<Json>
          full_name: string
          headline?: string | null
          id?: string
          languages?: NonNullable<Json>
          links?: NonNullable<Json>
          location?: string | null
          phone?: string | null
          rating?: number | null
          raw_cv?: string | null
          seniority?: string | null
          skills?: NonNullable<Json>
          soft_skills?: NonNullable<Json>
          source?: string
          source_ref?: string | null
          status?: string
          summary?: string | null
          updated_at?: string
          user_id: string
          years_experience?: number | null
        }
        Update: {
          ai_analysis?: NonNullable<Json>
          available?: boolean
          certifications?: NonNullable<Json>
          created_at?: string
          desired_roles?: NonNullable<Json>
          educations?: NonNullable<Json>
          email?: string | null
          experiences?: NonNullable<Json>
          full_name?: string
          headline?: string | null
          id?: string
          languages?: NonNullable<Json>
          links?: NonNullable<Json>
          location?: string | null
          phone?: string | null
          rating?: number | null
          raw_cv?: string | null
          seniority?: string | null
          skills?: NonNullable<Json>
          soft_skills?: NonNullable<Json>
          source?: string
          source_ref?: string | null
          status?: string
          summary?: string | null
          updated_at?: string
          user_id?: string
          years_experience?: number | null
        }
        Relationships: []
      }
      fl_cron_runs: {
        Row: {
          candidates_created: number
          candidates_updated: number
          created_at: string
          duration_ms: number
          error: string | null
          error_message: string | null
          finished_at: string | null
          id: string
          items_failed: number
          items_found: number | null
          items_processed: number
          items_skipped: number | null
          kind: string | null
          logs: string[] | null
          metadata: NonNullable<Json>
          source: string
          started_at: string | null
          status: string
          trigger: string | null
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          candidates_created?: number
          candidates_updated?: number
          created_at?: string
          duration_ms?: number
          error?: string | null
          error_message?: string | null
          finished_at?: string | null
          id?: string
          items_failed?: number
          items_found?: number | null
          items_processed?: number
          items_skipped?: number | null
          kind?: string | null
          logs?: string[] | null
          metadata?: NonNullable<Json>
          source: string
          started_at?: string | null
          status: string
          trigger?: string | null
          type: string
          user_id: string
        }
        Update: {
          candidates_created?: number
          candidates_updated?: number
          created_at?: string
          duration_ms?: number
          error?: string | null
          error_message?: string | null
          finished_at?: string | null
          id?: string
          items_failed?: number
          items_found?: number | null
          items_processed?: number
          items_skipped?: number | null
          kind?: string | null
          logs?: string[] | null
          metadata?: NonNullable<Json>
          source?: string
          started_at?: string | null
          status?: string
          trigger?: string | null
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      fl_google_connections: {
        Row: {
          access_token: string | null
          created_at: string
          email: string | null
          expires_at: string | null
          refresh_token: string
          scope: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token?: string | null
          created_at?: string
          email?: string | null
          expires_at?: string | null
          refresh_token: string
          scope?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string | null
          created_at?: string
          email?: string | null
          expires_at?: string | null
          refresh_token?: string
          scope?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      fl_interview_scorecards: {
        Row: {
          candidate_id: string | null
          created_at: string
          criteria: Json | null
          criteria_scores: NonNullable<Json>
          cultural_fit_score: number | null
          decision: string
          id: string
          interviewer_name: string
          job_id: string | null
          notes: string | null
          overall_score: number
          recommendation: string
          reviewer_name: string | null
          stage: string | null
          summary: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          candidate_id?: string | null
          created_at?: string
          criteria?: Json | null
          criteria_scores?: NonNullable<Json>
          cultural_fit_score?: number | null
          decision: string
          id?: string
          interviewer_name: string
          job_id?: string | null
          notes?: string | null
          overall_score?: number
          recommendation: string
          reviewer_name?: string | null
          stage?: string | null
          summary: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          candidate_id?: string | null
          created_at?: string
          criteria?: Json | null
          criteria_scores?: NonNullable<Json>
          cultural_fit_score?: number | null
          decision?: string
          id?: string
          interviewer_name?: string
          job_id?: string | null
          notes?: string | null
          overall_score?: number
          recommendation?: string
          reviewer_name?: string | null
          stage?: string | null
          summary?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fl_interview_scorecards_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "fl_candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fl_interview_scorecards_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "fl_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      fl_jobs: {
        Row: {
          accepts_applications: boolean
          ai_analysis: NonNullable<Json>
          benefits: NonNullable<Json>
          budget: number | null
          client_company: string | null
          client_contact: string | null
          company: string | null
          contract_type: string
          created_at: string
          daily_rate_max: number | null
          daily_rate_min: number | null
          department: string | null
          description: string
          employment_type: string | null
          experience_level: string
          id: string
          interview_kit: Json | null
          is_priority: boolean
          languages: string[] | null
          location: string
          nice_to_have: string[] | null
          positions_count: number
          priority: string | null
          raw_input: string | null
          remote_policy: string
          required_skills: string[] | null
          requirements: NonNullable<Json>
          responsibilities: NonNullable<Json>
          salary_currency: string | null
          salary_max: number | null
          salary_min: number | null
          seniority: string | null
          skills: NonNullable<Json>
          source: string | null
          source_ref: string | null
          start_date: string | null
          status: string
          title: string
          updated_at: string
          user_id: string
          views_count: number
        }
        ComputedFields: never
        Insert: {
          accepts_applications?: boolean
          ai_analysis?: NonNullable<Json>
          benefits?: NonNullable<Json>
          budget?: number | null
          client_company?: string | null
          client_contact?: string | null
          company?: string | null
          contract_type: string
          created_at?: string
          daily_rate_max?: number | null
          daily_rate_min?: number | null
          department?: string | null
          description: string
          employment_type?: string | null
          experience_level: string
          id?: string
          interview_kit?: Json | null
          is_priority?: boolean
          languages?: string[] | null
          location: string
          nice_to_have?: string[] | null
          positions_count?: number
          priority?: string | null
          raw_input?: string | null
          remote_policy: string
          required_skills?: string[] | null
          requirements?: NonNullable<Json>
          responsibilities?: NonNullable<Json>
          salary_currency?: string | null
          salary_max?: number | null
          salary_min?: number | null
          seniority?: string | null
          skills?: NonNullable<Json>
          source?: string | null
          source_ref?: string | null
          start_date?: string | null
          status: string
          title: string
          updated_at?: string
          user_id: string
          views_count?: number
        }
        Update: {
          accepts_applications?: boolean
          ai_analysis?: NonNullable<Json>
          benefits?: NonNullable<Json>
          budget?: number | null
          client_company?: string | null
          client_contact?: string | null
          company?: string | null
          contract_type?: string
          created_at?: string
          daily_rate_max?: number | null
          daily_rate_min?: number | null
          department?: string | null
          description?: string
          employment_type?: string | null
          experience_level?: string
          id?: string
          interview_kit?: Json | null
          is_priority?: boolean
          languages?: string[] | null
          location?: string
          nice_to_have?: string[] | null
          positions_count?: number
          priority?: string | null
          raw_input?: string | null
          remote_policy?: string
          required_skills?: string[] | null
          requirements?: NonNullable<Json>
          responsibilities?: NonNullable<Json>
          salary_currency?: string | null
          salary_max?: number | null
          salary_min?: number | null
          seniority?: string | null
          skills?: NonNullable<Json>
          source?: string | null
          source_ref?: string | null
          start_date?: string | null
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
          views_count?: number
        }
        Relationships: []
      }
      fl_notifications: {
        Row: {
          body: string | null
          candidate_id: string | null
          candidate_name: string | null
          created_at: string
          dedupe_key: string | null
          id: string
          is_read: boolean
          job_id: string | null
          job_title: string | null
          kind: string | null
          link: string | null
          message: string
          metadata: Json | null
          read_at: string | null
          score: number | null
          severity: string | null
          title: string | null
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          candidate_id?: string | null
          candidate_name?: string | null
          created_at?: string
          dedupe_key?: string | null
          id?: string
          is_read?: boolean
          job_id?: string | null
          job_title?: string | null
          kind?: string | null
          link?: string | null
          message: string
          metadata?: Json | null
          read_at?: string | null
          score?: number | null
          severity?: string | null
          title?: string | null
          type: string
          user_id: string
        }
        Update: {
          body?: string | null
          candidate_id?: string | null
          candidate_name?: string | null
          created_at?: string
          dedupe_key?: string | null
          id?: string
          is_read?: boolean
          job_id?: string | null
          job_title?: string | null
          kind?: string | null
          link?: string | null
          message?: string
          metadata?: Json | null
          read_at?: string | null
          score?: number | null
          severity?: string | null
          title?: string | null
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      fl_processed_emails: {
        Row: {
          message_id: string
          processed_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          message_id: string
          processed_at?: string
          user_id: string
        }
        Update: {
          message_id?: string
          processed_at?: string
          user_id?: string
        }
        Relationships: []
      }
      fl_processed_sheet_rows: {
        Row: {
          processed_at: string
          row_hash: string
          row_index: number | null
          spreadsheet_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          processed_at?: string
          row_hash: string
          row_index?: number | null
          spreadsheet_id: string
          user_id: string
        }
        Update: {
          processed_at?: string
          row_hash?: string
          row_index?: number | null
          spreadsheet_id?: string
          user_id?: string
        }
        Relationships: []
      }
      fl_settings: {
        Row: {
          ai_model: string
          alert_score_threshold: number
          auto_alerts_enabled: boolean
          auto_candidate_emails: boolean
          auto_match: boolean
          auto_sync: boolean
          created_at: string
          email_provider: string | null
          gmail_cron_enabled: boolean
          gmail_interval_minutes: number
          gmail_keywords: string
          gmail_last_run_at: string | null
          gmail_max_per_run: number
          gmail_require_attachment: boolean
          gmail_search_query: string
          sender_signature: string | null
          sheets_cron_enabled: boolean
          sheets_interval_minutes: number
          sheets_last_run_at: string | null
          sheets_max_per_run: number
          sheets_range: string
          sheets_spreadsheet_id: string | null
          skytab_sheet_id: string | null
          spreadsheet_provider: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_model: string
          alert_score_threshold?: number
          auto_alerts_enabled?: boolean
          auto_candidate_emails?: boolean
          auto_match?: boolean
          auto_sync?: boolean
          created_at?: string
          email_provider?: string | null
          gmail_cron_enabled?: boolean
          gmail_interval_minutes?: number
          gmail_keywords: string
          gmail_last_run_at?: string | null
          gmail_max_per_run?: number
          gmail_require_attachment?: boolean
          gmail_search_query: string
          sender_signature?: string | null
          sheets_cron_enabled?: boolean
          sheets_interval_minutes?: number
          sheets_last_run_at?: string | null
          sheets_max_per_run?: number
          sheets_range: string
          sheets_spreadsheet_id?: string | null
          skytab_sheet_id?: string | null
          spreadsheet_provider?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_model?: string
          alert_score_threshold?: number
          auto_alerts_enabled?: boolean
          auto_candidate_emails?: boolean
          auto_match?: boolean
          auto_sync?: boolean
          created_at?: string
          email_provider?: string | null
          gmail_cron_enabled?: boolean
          gmail_interval_minutes?: number
          gmail_keywords?: string
          gmail_last_run_at?: string | null
          gmail_max_per_run?: number
          gmail_require_attachment?: boolean
          gmail_search_query?: string
          sender_signature?: string | null
          sheets_cron_enabled?: boolean
          sheets_interval_minutes?: number
          sheets_last_run_at?: string | null
          sheets_max_per_run?: number
          sheets_range?: string
          sheets_spreadsheet_id?: string | null
          skytab_sheet_id?: string | null
          spreadsheet_provider?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      fo_invoices: {
        Row: {
          created_at: string | null
          error_message: string | null
          extracted: Json | null
          file_name: string
          id: string
          odoo_move_id: number | null
          odoo_move_name: string | null
          odoo_partner_created: boolean
          odoo_partner_id: number | null
          odoo_purchase_id: number | null
          odoo_purchase_name: string | null
          status: string
          storage_path: string
          supplier_match: Json | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          error_message?: string | null
          extracted?: Json | null
          file_name: string
          id?: string
          odoo_move_id?: number | null
          odoo_move_name?: string | null
          odoo_partner_created?: boolean
          odoo_partner_id?: number | null
          odoo_purchase_id?: number | null
          odoo_purchase_name?: string | null
          status?: string
          storage_path: string
          supplier_match?: Json | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          error_message?: string | null
          extracted?: Json | null
          file_name?: string
          id?: string
          odoo_move_id?: number | null
          odoo_move_name?: string | null
          odoo_partner_created?: boolean
          odoo_partner_id?: number | null
          odoo_purchase_id?: number | null
          odoo_purchase_name?: string | null
          status?: string
          storage_path?: string
          supplier_match?: Json | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      fp_chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          metadata: Json | null
          project_id: string
          role: string
          section_key: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          metadata?: Json | null
          project_id: string
          role?: string
          section_key?: string | null
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          project_id?: string
          role?: string
          section_key?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fp_chat_messages_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "fp_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      fp_plan_sections: {
        Row: {
          chart_config: Json | null
          content: string
          created_at: string
          id: string
          order: number
          project_id: string
          section_key: string | null
          status: string
          title: string
          updated_at: string
          user_id: string
          version: number | null
        }
        ComputedFields: never
        Insert: {
          chart_config?: Json | null
          content: string
          created_at?: string
          id?: string
          order?: number
          project_id: string
          section_key?: string | null
          status?: string
          title: string
          updated_at?: string
          user_id: string
          version?: number | null
        }
        Update: {
          chart_config?: Json | null
          content?: string
          created_at?: string
          id?: string
          order?: number
          project_id?: string
          section_key?: string | null
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "fp_plan_sections_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "fp_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      fp_projects: {
        Row: {
          business_model: string | null
          created_at: string
          currency: string
          description: string | null
          id: string
          idea: string | null
          industry: string | null
          initial_investment: number
          kpis: NonNullable<Json>
          legal_form: string | null
          location: string | null
          monthly_budget: number
          name: string
          progress: number | null
          sector: string | null
          starting_capital: number | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          business_model?: string | null
          created_at?: string
          currency: string
          description?: string | null
          id?: string
          idea?: string | null
          industry?: string | null
          initial_investment?: number
          kpis?: NonNullable<Json>
          legal_form?: string | null
          location?: string | null
          monthly_budget?: number
          name: string
          progress?: number | null
          sector?: string | null
          starting_capital?: number | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          business_model?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          id?: string
          idea?: string | null
          industry?: string | null
          initial_investment?: number
          kpis?: NonNullable<Json>
          legal_form?: string | null
          location?: string | null
          monthly_budget?: number
          name?: string
          progress?: number | null
          sector?: string | null
          starting_capital?: number | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      fp_settings: {
        Row: {
          ai_model: string
          created_at: string
          currency: string
          language: string
          tax_rate: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_model: string
          created_at?: string
          currency: string
          language: string
          tax_rate?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_model?: string
          created_at?: string
          currency?: string
          language?: string
          tax_rate?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      google_connections: {
        Row: {
          access_token: string
          created_at: string
          expires_at: string
          google_email: string | null
          refresh_token: string
          scope: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          created_at?: string
          expires_at: string
          google_email?: string | null
          refresh_token: string
          scope: string
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string
          created_at?: string
          expires_at?: string
          google_email?: string | null
          refresh_token?: string
          scope?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      guny_campaign_emails: {
        Row: {
          campaign_id: string
          created_at: string
          design: Json | null
          from_email: string
          from_name: string
          html: string
          id: string
          name: string
          order_index: number
          preheader: string | null
          reply_to: string | null
          status: string
          subject: string
          template_id: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          design?: Json | null
          from_email: string
          from_name: string
          html: string
          id?: string
          name: string
          order_index?: number
          preheader?: string | null
          reply_to?: string | null
          status: string
          subject: string
          template_id?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          design?: Json | null
          from_email?: string
          from_name?: string
          html?: string
          id?: string
          name?: string
          order_index?: number
          preheader?: string | null
          reply_to?: string | null
          status?: string
          subject?: string
          template_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      guny_campaign_kpis: {
        Row: {
          bounced_count: number
          campaign_id: string
          click_rate: number
          clicked_count: number
          complained_count: number
          delivered_count: number
          delivery_rate: number
          last_synced_at: string | null
          open_rate: number
          opened_count: number
          raw_stats: Json | null
          unique_clicked_count: number
          unique_opened_count: number
          unsubscribed_count: number
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bounced_count?: number
          campaign_id: string
          click_rate?: number
          clicked_count?: number
          complained_count?: number
          delivered_count?: number
          delivery_rate?: number
          last_synced_at?: string | null
          open_rate?: number
          opened_count?: number
          raw_stats?: Json | null
          unique_clicked_count?: number
          unique_opened_count?: number
          unsubscribed_count?: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          bounced_count?: number
          campaign_id?: string
          click_rate?: number
          clicked_count?: number
          complained_count?: number
          delivered_count?: number
          delivery_rate?: number
          last_synced_at?: string | null
          open_rate?: number
          opened_count?: number
          raw_stats?: Json | null
          unique_clicked_count?: number
          unique_opened_count?: number
          unsubscribed_count?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "guny_campaign_kpis_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: true
            referencedRelation: "guny_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      guny_campaign_schedules: {
        Row: {
          campaign_id: string
          created_at: string
          error: string | null
          failed_count: number
          html: string
          id: string
          scheduled_at: string | null
          sent_at: string | null
          sent_count: number
          status: string
          subject: string
          title: string
          total_count: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          error?: string | null
          failed_count?: number
          html: string
          id?: string
          scheduled_at?: string | null
          sent_at?: string | null
          sent_count?: number
          status: string
          subject: string
          title: string
          total_count?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          error?: string | null
          failed_count?: number
          html?: string
          id?: string
          scheduled_at?: string | null
          sent_at?: string | null
          sent_count?: number
          status?: string
          subject?: string
          title?: string
          total_count?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      guny_campaigns: {
        Row: {
          campaign_type: string | null
          contact_list_id: string | null
          created_at: string
          error: string | null
          failed_count: number
          from_email: string
          from_name: string
          html: string | null
          id: string
          name: string
          preheader: string | null
          recipients: string[]
          recipients_data: Json | null
          reply_to: string | null
          scheduled_at: string | null
          sent_at: string | null
          sent_count: number
          status: string
          subject: string
          template_id: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_type?: string | null
          contact_list_id?: string | null
          created_at?: string
          error?: string | null
          failed_count?: number
          from_email: string
          from_name: string
          html?: string | null
          id?: string
          name: string
          preheader?: string | null
          recipients?: string[]
          recipients_data?: Json | null
          reply_to?: string | null
          scheduled_at?: string | null
          sent_at?: string | null
          sent_count?: number
          status: string
          subject: string
          template_id?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          campaign_type?: string | null
          contact_list_id?: string | null
          created_at?: string
          error?: string | null
          failed_count?: number
          from_email?: string
          from_name?: string
          html?: string | null
          id?: string
          name?: string
          preheader?: string | null
          recipients?: string[]
          recipients_data?: Json | null
          reply_to?: string | null
          scheduled_at?: string | null
          sent_at?: string | null
          sent_count?: number
          status?: string
          subject?: string
          template_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      guny_contact_list_members: {
        Row: {
          contact_id: string
          created_at: string
          id: string
          list_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          created_at?: string
          id?: string
          list_id: string
          user_id: string
        }
        Update: {
          contact_id?: string
          created_at?: string
          id?: string
          list_id?: string
          user_id?: string
        }
        Relationships: []
      }
      guny_contact_lists: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      guny_contacts: {
        Row: {
          champs: NonNullable<Json>
          created_at: string
          email: string
          entreprise: string | null
          id: string
          nom: string | null
          prenom: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          champs?: NonNullable<Json>
          created_at?: string
          email: string
          entreprise?: string | null
          id?: string
          nom?: string | null
          prenom?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          champs?: NonNullable<Json>
          created_at?: string
          email?: string
          entreprise?: string | null
          id?: string
          nom?: string | null
          prenom?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      guny_diffusion_workflow_executions: {
        Row: {
          created_at: string
          current_node_id: string
          history: NonNullable<Json>
          id: string
          last_executed_at: string | null
          next_evaluation_at: string | null
          recipient: string
          recipient_data: Json | null
          status: string
          updated_at: string | null
          user_id: string
          workflow_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_node_id: string
          history?: NonNullable<Json>
          id?: string
          last_executed_at?: string | null
          next_evaluation_at?: string | null
          recipient: string
          recipient_data?: Json | null
          status: string
          updated_at?: string | null
          user_id: string
          workflow_id: string
        }
        Update: {
          created_at?: string
          current_node_id?: string
          history?: NonNullable<Json>
          id?: string
          last_executed_at?: string | null
          next_evaluation_at?: string | null
          recipient?: string
          recipient_data?: Json | null
          status?: string
          updated_at?: string | null
          user_id?: string
          workflow_id?: string
        }
        Relationships: []
      }
      guny_diffusion_workflows: {
        Row: {
          contact_list_id: string | null
          created_at: string
          description: string | null
          graph: NonNullable<Json>
          id: string
          name: string
          status: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_list_id?: string | null
          created_at?: string
          description?: string | null
          graph?: NonNullable<Json>
          id?: string
          name: string
          status: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          contact_list_id?: string | null
          created_at?: string
          description?: string | null
          graph?: NonNullable<Json>
          id?: string
          name?: string
          status?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      guny_settings: {
        Row: {
          created_at: string
          display_name: string | null
          sender_email: string | null
          sender_name: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          sender_email?: string | null
          sender_name?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          sender_email?: string | null
          sender_name?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      guny_template_assets: {
        Row: {
          created_at: string
          id: string
          kind: string
          metadata: NonNullable<Json>
          model: string | null
          prompt: string | null
          public_url: string
          storage_path: string
          template_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind: string
          metadata?: NonNullable<Json>
          model?: string | null
          prompt?: string | null
          public_url: string
          storage_path: string
          template_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          metadata?: NonNullable<Json>
          model?: string | null
          prompt?: string | null
          public_url?: string
          storage_path?: string
          template_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      guny_template_revisions: {
        Row: {
          created_at: string
          design: NonNullable<Json>
          html: string | null
          id: string
          instruction: string | null
          template_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          design?: NonNullable<Json>
          html?: string | null
          id?: string
          instruction?: string | null
          template_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          design?: NonNullable<Json>
          html?: string | null
          id?: string
          instruction?: string | null
          template_id?: string
          user_id?: string
        }
        Relationships: []
      }
      guny_templates: {
        Row: {
          created_at: string
          description: string | null
          design: NonNullable<Json>
          html: string | null
          id: string
          name: string
          prompt: string | null
          step: string
          updated_at: string | null
          user_id: string
          validated: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          design?: NonNullable<Json>
          html?: string | null
          id?: string
          name: string
          prompt?: string | null
          step: string
          updated_at?: string | null
          user_id: string
          validated?: boolean
        }
        Update: {
          created_at?: string
          description?: string | null
          design?: NonNullable<Json>
          html?: string | null
          id?: string
          name?: string
          prompt?: string | null
          step?: string
          updated_at?: string | null
          user_id?: string
          validated?: boolean
        }
        Relationships: []
      }
      ideas: {
        Row: {
          created_at: string
          description: string
          id: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          id?: string
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      immo_properties: {
        Row: {
          ai_analysis: NonNullable<Json>
          bedrooms: number
          city: string
          condition: string
          created_at: string
          description: string
          highlights: NonNullable<Json>
          id: string
          photos: string[]
          price: number
          property_type: string
          published: boolean
          rooms: number
          surface: number
          title: string
          transaction: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_analysis?: NonNullable<Json>
          bedrooms?: number
          city: string
          condition: string
          created_at?: string
          description: string
          highlights?: NonNullable<Json>
          id?: string
          photos?: string[]
          price?: number
          property_type: string
          published?: boolean
          rooms?: number
          surface?: number
          title: string
          transaction: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_analysis?: NonNullable<Json>
          bedrooms?: number
          city?: string
          condition?: string
          created_at?: string
          description?: string
          highlights?: NonNullable<Json>
          id?: string
          photos?: string[]
          price?: number
          property_type?: string
          published?: boolean
          rooms?: number
          surface?: number
          title?: string
          transaction?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ky_company_enrichments: {
        Row: {
          ai_summary: string | null
          city: string | null
          company_name: string
          country: string | null
          created_at: string
          domain: string | null
          employee_range: string | null
          headquarters_address: string | null
          id: string
          industry: string | null
          key_people: NonNullable<Json>
          legal_form: string | null
          opportunity_score: number | null
          raw_enrichment: NonNullable<Json>
          revenue_range: string | null
          siren_siret: string | null
          social_links: NonNullable<Json>
          tech_stack: NonNullable<Json>
          updated_at: string
          user_id: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          ai_summary?: string | null
          city?: string | null
          company_name: string
          country?: string | null
          created_at?: string
          domain?: string | null
          employee_range?: string | null
          headquarters_address?: string | null
          id?: string
          industry?: string | null
          key_people?: NonNullable<Json>
          legal_form?: string | null
          opportunity_score?: number | null
          raw_enrichment?: NonNullable<Json>
          revenue_range?: string | null
          siren_siret?: string | null
          social_links?: NonNullable<Json>
          tech_stack?: NonNullable<Json>
          updated_at?: string
          user_id: string
          website?: string | null
        }
        Update: {
          ai_summary?: string | null
          city?: string | null
          company_name?: string
          country?: string | null
          created_at?: string
          domain?: string | null
          employee_range?: string | null
          headquarters_address?: string | null
          id?: string
          industry?: string | null
          key_people?: NonNullable<Json>
          legal_form?: string | null
          opportunity_score?: number | null
          raw_enrichment?: NonNullable<Json>
          revenue_range?: string | null
          siren_siret?: string | null
          social_links?: NonNullable<Json>
          tech_stack?: NonNullable<Json>
          updated_at?: string
          user_id?: string
          website?: string | null
        }
        Relationships: []
      }
      ky_lead_searches: {
        Row: {
          brief: string | null
          created_at: string
          error: string | null
          id: string
          location: string | null
          sector: string
          status: string
          target_count: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brief?: string | null
          created_at?: string
          error?: string | null
          id?: string
          location?: string | null
          sector: string
          status: string
          target_count?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          brief?: string | null
          created_at?: string
          error?: string | null
          id?: string
          location?: string | null
          sector?: string
          status?: string
          target_count?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ky_leads: {
        Row: {
          analysis: string | null
          approach: string | null
          city: string | null
          company_name: string
          company_size: string | null
          contacts: NonNullable<Json>
          country: string | null
          created_at: string
          email: string | null
          error: string | null
          id: string
          odoo_lead_id: number | null
          odoo_partner_id: number | null
          phone: string | null
          position: number
          score: number | null
          search_id: string | null
          sector: string | null
          sources: NonNullable<Json>
          status: string
          street: string | null
          summary: string | null
          updated_at: string
          user_id: string
          website: string | null
          zip: string | null
        }
        ComputedFields: never
        Insert: {
          analysis?: string | null
          approach?: string | null
          city?: string | null
          company_name: string
          company_size?: string | null
          contacts?: NonNullable<Json>
          country?: string | null
          created_at?: string
          email?: string | null
          error?: string | null
          id?: string
          odoo_lead_id?: number | null
          odoo_partner_id?: number | null
          phone?: string | null
          position?: number
          score?: number | null
          search_id?: string | null
          sector?: string | null
          sources?: NonNullable<Json>
          status: string
          street?: string | null
          summary?: string | null
          updated_at?: string
          user_id: string
          website?: string | null
          zip?: string | null
        }
        Update: {
          analysis?: string | null
          approach?: string | null
          city?: string | null
          company_name?: string
          company_size?: string | null
          contacts?: NonNullable<Json>
          country?: string | null
          created_at?: string
          email?: string | null
          error?: string | null
          id?: string
          odoo_lead_id?: number | null
          odoo_partner_id?: number | null
          phone?: string | null
          position?: number
          score?: number | null
          search_id?: string | null
          sector?: string | null
          sources?: NonNullable<Json>
          status?: string
          street?: string | null
          summary?: string | null
          updated_at?: string
          user_id?: string
          website?: string | null
          zip?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ky_leads_search_id_fkey"
            columns: ["search_id"]
            isOneToOne: false
            referencedRelation: "ky_lead_searches"
            referencedColumns: ["id"]
          },
        ]
      }
      lab_activity: {
        Row: {
          action: string
          app: string
          app_key: string | null
          created_at: string | null
          entity_title: string
          id: string
          kind: string | null
          seconds_saved: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          app: string
          app_key?: string | null
          created_at?: string | null
          entity_title: string
          id?: string
          kind?: string | null
          seconds_saved?: number | null
          user_id?: string | null
        }
        Update: {
          action?: string
          app?: string
          app_key?: string | null
          created_at?: string | null
          entity_title?: string
          id?: string
          kind?: string | null
          seconds_saved?: number | null
          user_id?: string | null
        }
        Relationships: []
      }
      lab_entity_links: {
        Row: {
          created_at: string | null
          id: string
          metadata: NonNullable<Json>
          owner_id: string
          relation_type: string
          source_app: string
          source_id: string
          target_app: string
          target_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          metadata?: NonNullable<Json>
          owner_id: string
          relation_type: string
          source_app: string
          source_id: string
          target_app: string
          target_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          metadata?: NonNullable<Json>
          owner_id?: string
          relation_type?: string
          source_app?: string
          source_id?: string
          target_app?: string
          target_id?: string
        }
        Relationships: []
      }
      lab_events: {
        Row: {
          created_at: string | null
          event_type: string
          id: string
          owner_id: string
          payload: NonNullable<Json>
          processed_by: string[] | null
          source_app: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          event_type: string
          id?: string
          owner_id: string
          payload?: NonNullable<Json>
          processed_by?: string[] | null
          source_app: string
        }
        Update: {
          created_at?: string | null
          event_type?: string
          id?: string
          owner_id?: string
          payload?: NonNullable<Json>
          processed_by?: string[] | null
          source_app?: string
        }
        Relationships: []
      }
      lab_studio_assets: {
        Row: {
          asset_type: string | null
          asset_url: string | null
          content: Json | null
          created_at: string | null
          file_id: string | null
          format: string | null
          id: string
          metadata: Json | null
          model: string | null
          params: Json | null
          prompt: string
          provider: string | null
          public_url: string | null
          source_asset_id: string | null
          storage_path: string | null
          tags: string[] | null
          thumbnail_url: string | null
          title: string
          type: string
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          asset_type?: string | null
          asset_url?: string | null
          content?: Json | null
          created_at?: string | null
          file_id?: string | null
          format?: string | null
          id?: string
          metadata?: Json | null
          model?: string | null
          params?: Json | null
          prompt: string
          provider?: string | null
          public_url?: string | null
          source_asset_id?: string | null
          storage_path?: string | null
          tags?: string[] | null
          thumbnail_url?: string | null
          title: string
          type: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          asset_type?: string | null
          asset_url?: string | null
          content?: Json | null
          created_at?: string | null
          file_id?: string | null
          format?: string | null
          id?: string
          metadata?: Json | null
          model?: string | null
          params?: Json | null
          prompt?: string
          provider?: string | null
          public_url?: string | null
          source_asset_id?: string | null
          storage_path?: string | null
          tags?: string[] | null
          thumbnail_url?: string | null
          title?: string
          type?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      lab_tagged_items: {
        Row: {
          app: string
          created_at: string | null
          id: string
          item_id: string
          owner_id: string
          tag_id: string
        }
        ComputedFields: never
        Insert: {
          app: string
          created_at?: string | null
          id?: string
          item_id: string
          owner_id: string
          tag_id: string
        }
        Update: {
          app?: string
          created_at?: string | null
          id?: string
          item_id?: string
          owner_id?: string
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lab_tagged_items_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "lab_tags"
            referencedColumns: ["id"]
          },
        ]
      }
      lab_tags: {
        Row: {
          color: string
          created_at: string | null
          id: string
          name: string
          owner_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string | null
          id?: string
          name: string
          owner_id: string
        }
        Update: {
          color?: string
          created_at?: string | null
          id?: string
          name?: string
          owner_id?: string
        }
        Relationships: []
      }
      lab_tool_executions: {
        Row: {
          created_at: string | null
          fingerprint: string
          operation: string
          result: Json | null
          status: string
          token: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          fingerprint: string
          operation: string
          result?: Json | null
          status?: string
          token: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          fingerprint?: string
          operation?: string
          result?: Json | null
          status?: string
          token?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      lab_web_cache: {
        Row: {
          content: string | null
          created_at: string | null
          expires_at: string | null
          fetched_at: string
          id: string
          markdown: string | null
          metadata: Json | null
          summary: string | null
          tags: string[] | null
          title: string | null
          type: string | null
          url: string
          url_or_query: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string | null
          expires_at?: string | null
          fetched_at?: string
          id?: string
          markdown?: string | null
          metadata?: Json | null
          summary?: string | null
          tags?: string[] | null
          title?: string | null
          type?: string | null
          url: string
          url_or_query?: string | null
          user_id?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string | null
          expires_at?: string | null
          fetched_at?: string
          id?: string
          markdown?: string | null
          metadata?: Json | null
          summary?: string | null
          tags?: string[] | null
          title?: string | null
          type?: string | null
          url?: string
          url_or_query?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      lab_whiteboard: {
        Row: {
          app_state: NonNullable<Json>
          created_at: string | null
          elements: NonNullable<Json>
          expires_at: string | null
          id: string
          is_favorite: boolean
          key: string | null
          metadata: Json | null
          routine_id: string | null
          run_id: string | null
          scope: string | null
          tags: string[] | null
          thumbnail: string | null
          title: string
          updated_at: string | null
          user_id: string | null
          value: Json | null
        }
        ComputedFields: never
        Insert: {
          app_state?: NonNullable<Json>
          created_at?: string | null
          elements?: NonNullable<Json>
          expires_at?: string | null
          id?: string
          is_favorite?: boolean
          key?: string | null
          metadata?: Json | null
          routine_id?: string | null
          run_id?: string | null
          scope?: string | null
          tags?: string[] | null
          thumbnail?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string | null
          value?: Json | null
        }
        Update: {
          app_state?: NonNullable<Json>
          created_at?: string | null
          elements?: NonNullable<Json>
          expires_at?: string | null
          id?: string
          is_favorite?: boolean
          key?: string | null
          metadata?: Json | null
          routine_id?: string | null
          run_id?: string | null
          scope?: string | null
          tags?: string[] | null
          thumbnail?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string | null
          value?: Json | null
        }
        Relationships: []
      }
      mailgun_connections: {
        Row: {
          api_base: string
          api_key: string
          created_at: string
          domain: string
          from_email: string
          from_name: string
          id: string
          last_tested_at: string | null
          signing_key: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          api_base: string
          api_key: string
          created_at?: string
          domain: string
          from_email: string
          from_name: string
          id?: string
          last_tested_at?: string | null
          signing_key?: string | null
          status: string
          updated_at?: string
          user_id: string
        }
        Update: {
          api_base?: string
          api_key?: string
          created_at?: string
          domain?: string
          from_email?: string
          from_name?: string
          id?: string
          last_tested_at?: string | null
          signing_key?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      mg_inbound_secret: {
        Row: {
          id: number
          token: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          token: string
        }
        Update: {
          id?: number
          token?: string
        }
        Relationships: []
      }
      mlh_activity_logs: {
        Row: {
          action: string
          agent_explanation: string | null
          agent_id: string | null
          contact_id: string | null
          conversation_id: string | null
          created_at: string
          description: string | null
          details: NonNullable<Json>
          email_id: string | null
          error_message: string | null
          id: string
          metadata: Json | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          agent_explanation?: string | null
          agent_id?: string | null
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string
          description?: string | null
          details?: NonNullable<Json>
          email_id?: string | null
          error_message?: string | null
          id?: string
          metadata?: Json | null
          status?: string
          user_id: string
        }
        Update: {
          action?: string
          agent_explanation?: string | null
          agent_id?: string | null
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string
          description?: string | null
          details?: NonNullable<Json>
          email_id?: string | null
          error_message?: string | null
          id?: string
          metadata?: Json | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mlh_activity_logs_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "mlh_agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mlh_activity_logs_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "mlh_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mlh_activity_logs_email_id_fkey"
            columns: ["email_id"]
            isOneToOne: false
            referencedRelation: "mlh_emails"
            referencedColumns: ["id"]
          },
        ]
      }
      mlh_agents: {
        Row: {
          alias: string
          avatar_url: string | null
          created_at: string
          domain: string
          forward_to: string | null
          id: string
          is_active: boolean
          job_title: string
          model: string | null
          model_override: string | null
          name: string
          outbound_mode: string
          persona_prompt: string
          reply_delay_seconds: number
          role: string | null
          signature_html: string | null
          status: string | null
          system_prompt: string | null
          temperature: number | null
          tools_enabled: string[] | null
          total_emails_received: number | null
          total_emails_sent: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alias: string
          avatar_url?: string | null
          created_at?: string
          domain: string
          forward_to?: string | null
          id?: string
          is_active?: boolean
          job_title: string
          model?: string | null
          model_override?: string | null
          name: string
          outbound_mode?: string
          persona_prompt: string
          reply_delay_seconds?: number
          role?: string | null
          signature_html?: string | null
          status?: string | null
          system_prompt?: string | null
          temperature?: number | null
          tools_enabled?: string[] | null
          total_emails_received?: number | null
          total_emails_sent?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          alias?: string
          avatar_url?: string | null
          created_at?: string
          domain?: string
          forward_to?: string | null
          id?: string
          is_active?: boolean
          job_title?: string
          model?: string | null
          model_override?: string | null
          name?: string
          outbound_mode?: string
          persona_prompt?: string
          reply_delay_seconds?: number
          role?: string | null
          signature_html?: string | null
          status?: string | null
          system_prompt?: string | null
          temperature?: number | null
          tools_enabled?: string[] | null
          total_emails_received?: number | null
          total_emails_sent?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      mlh_contacts: {
        Row: {
          company: string | null
          created_at: string
          custom_fields: NonNullable<Json>
          email: string
          enriched_by_agent_id: string | null
          first_seen_at: string
          id: string
          intent: string | null
          last_agent_id: string | null
          last_contact_at: string | null
          last_contacted_at: string | null
          lead_score: number
          name: string | null
          notes: string | null
          opportunity_score: number | null
          phone: string | null
          sentiment: string | null
          source: string | null
          status: string
          tags: string[]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          custom_fields?: NonNullable<Json>
          email: string
          enriched_by_agent_id?: string | null
          first_seen_at?: string
          id?: string
          intent?: string | null
          last_agent_id?: string | null
          last_contact_at?: string | null
          last_contacted_at?: string | null
          lead_score?: number
          name?: string | null
          notes?: string | null
          opportunity_score?: number | null
          phone?: string | null
          sentiment?: string | null
          source?: string | null
          status?: string
          tags?: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          company?: string | null
          created_at?: string
          custom_fields?: NonNullable<Json>
          email?: string
          enriched_by_agent_id?: string | null
          first_seen_at?: string
          id?: string
          intent?: string | null
          last_agent_id?: string | null
          last_contact_at?: string | null
          last_contacted_at?: string | null
          lead_score?: number
          name?: string | null
          notes?: string | null
          opportunity_score?: number | null
          phone?: string | null
          sentiment?: string | null
          source?: string | null
          status?: string
          tags?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mlh_contacts_last_agent_id_fkey"
            columns: ["last_agent_id"]
            isOneToOne: false
            referencedRelation: "mlh_agents"
            referencedColumns: ["id"]
          },
        ]
      }
      mlh_conversations: {
        Row: {
          agent_id: string
          contact_id: string
          created_at: string
          id: string
          last_message_at: string
          message_count: number
          status: string
          subject: string
          summary: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          contact_id: string
          created_at?: string
          id?: string
          last_message_at?: string
          message_count?: number
          status?: string
          subject: string
          summary?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          agent_id?: string
          contact_id?: string
          created_at?: string
          id?: string
          last_message_at?: string
          message_count?: number
          status?: string
          subject?: string
          summary?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mlh_conversations_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "mlh_agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mlh_conversations_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "mlh_contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      mlh_dashboard_kpis: {
        Row: {
          active_agents: number | null
          emails_received: number | null
          emails_sent: number | null
          opportunities: number | null
          response_rate: number | null
          total_contacts: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active_agents?: number | null
          emails_received?: number | null
          emails_sent?: number | null
          opportunities?: number | null
          response_rate?: number | null
          total_contacts?: number | null
          user_id: string
        }
        Update: {
          active_agents?: number | null
          emails_received?: number | null
          emails_sent?: number | null
          opportunities?: number | null
          response_rate?: number | null
          total_contacts?: number | null
          user_id?: string
        }
        Relationships: []
      }
      mlh_emails: {
        Row: {
          agent_explanation: string | null
          agent_id: string
          body_html: string | null
          body_plain: string
          confidence_score: number | null
          contact_id: string | null
          conversation_id: string | null
          created_at: string
          direction: string
          draft_body_plain: string | null
          error_message: string | null
          from_address: string
          from_name: string | null
          headers: NonNullable<Json>
          id: string
          in_reply_to: string | null
          intent: string | null
          is_archived: boolean | null
          is_read: boolean | null
          is_starred: boolean | null
          mailgun_message_id: string | null
          message_id: string | null
          metadata: Json | null
          needs_approval: boolean
          references_header: string | null
          reply_to: string | null
          scheduled_send_at: string | null
          status: string
          subject: string
          to_address: string
          to_name: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_explanation?: string | null
          agent_id: string
          body_html?: string | null
          body_plain: string
          confidence_score?: number | null
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string
          direction: string
          draft_body_plain?: string | null
          error_message?: string | null
          from_address: string
          from_name?: string | null
          headers?: NonNullable<Json>
          id?: string
          in_reply_to?: string | null
          intent?: string | null
          is_archived?: boolean | null
          is_read?: boolean | null
          is_starred?: boolean | null
          mailgun_message_id?: string | null
          message_id?: string | null
          metadata?: Json | null
          needs_approval?: boolean
          references_header?: string | null
          reply_to?: string | null
          scheduled_send_at?: string | null
          status: string
          subject: string
          to_address: string
          to_name?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          agent_explanation?: string | null
          agent_id?: string
          body_html?: string | null
          body_plain?: string
          confidence_score?: number | null
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string
          direction?: string
          draft_body_plain?: string | null
          error_message?: string | null
          from_address?: string
          from_name?: string | null
          headers?: NonNullable<Json>
          id?: string
          in_reply_to?: string | null
          intent?: string | null
          is_archived?: boolean | null
          is_read?: boolean | null
          is_starred?: boolean | null
          mailgun_message_id?: string | null
          message_id?: string | null
          metadata?: Json | null
          needs_approval?: boolean
          references_header?: string | null
          reply_to?: string | null
          scheduled_send_at?: string | null
          status?: string
          subject?: string
          to_address?: string
          to_name?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mlh_emails_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "mlh_agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mlh_emails_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "mlh_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mlh_emails_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "mlh_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      mlh_knowledge_documents: {
        Row: {
          agent_id: string | null
          category: string
          content: string
          created_at: string
          id: string
          is_active: boolean
          metadata: NonNullable<Json>
          tags: string[] | null
          title: string
          token_count: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          category: string
          content: string
          created_at?: string
          id?: string
          is_active?: boolean
          metadata?: NonNullable<Json>
          tags?: string[] | null
          title: string
          token_count?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          agent_id?: string | null
          category?: string
          content?: string
          created_at?: string
          id?: string
          is_active?: boolean
          metadata?: NonNullable<Json>
          tags?: string[] | null
          title?: string
          token_count?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mlh_knowledge_documents_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "mlh_agents"
            referencedColumns: ["id"]
          },
        ]
      }
      mlh_mailgun_webhook_events: {
        Row: {
          agent_id: string | null
          created_at: string
          event_type: string
          id: string
          mailgun_message_id: string | null
          message_id: string | null
          payload: NonNullable<Json>
          processed: boolean
          recipient: string | null
          sender: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          created_at?: string
          event_type: string
          id?: string
          mailgun_message_id?: string | null
          message_id?: string | null
          payload?: NonNullable<Json>
          processed?: boolean
          recipient?: string | null
          sender?: string | null
          user_id: string
        }
        Update: {
          agent_id?: string | null
          created_at?: string
          event_type?: string
          id?: string
          mailgun_message_id?: string | null
          message_id?: string | null
          payload?: NonNullable<Json>
          processed?: boolean
          recipient?: string | null
          sender?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mlh_mailgun_webhook_events_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "mlh_agents"
            referencedColumns: ["id"]
          },
        ]
      }
      mlh_peer_consultations: {
        Row: {
          answered_at: string | null
          consulted_agent_id: string
          conversation_id: string | null
          created_at: string
          id: string
          initiating_agent_id: string
          query: string
          question: string | null
          requester_agent_id: string | null
          response: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answered_at?: string | null
          consulted_agent_id: string
          conversation_id?: string | null
          created_at?: string
          id?: string
          initiating_agent_id: string
          query: string
          question?: string | null
          requester_agent_id?: string | null
          response?: string | null
          status?: string
          user_id: string
        }
        Update: {
          answered_at?: string | null
          consulted_agent_id?: string
          conversation_id?: string | null
          created_at?: string
          id?: string
          initiating_agent_id?: string
          query?: string
          question?: string | null
          requester_agent_id?: string | null
          response?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mlh_peer_consultations_consulted_agent_id_fkey"
            columns: ["consulted_agent_id"]
            isOneToOne: false
            referencedRelation: "mlh_agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mlh_peer_consultations_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "mlh_conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mlh_peer_consultations_initiating_agent_id_fkey"
            columns: ["initiating_agent_id"]
            isOneToOne: false
            referencedRelation: "mlh_agents"
            referencedColumns: ["id"]
          },
        ]
      }
      mlt_clients: {
        Row: {
          address: string | null
          company: string | null
          created_at: string
          email: string
          first_name: string | null
          full_name: string | null
          id: string
          last_name: string | null
          metadata: Json | null
          name: string
          notes: string | null
          phone: string | null
          status: string
          tags: string[]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          company?: string | null
          created_at?: string
          email: string
          first_name?: string | null
          full_name?: string | null
          id?: string
          last_name?: string | null
          metadata?: Json | null
          name: string
          notes?: string | null
          phone?: string | null
          status?: string
          tags?: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string | null
          company?: string | null
          created_at?: string
          email?: string
          first_name?: string | null
          full_name?: string | null
          id?: string
          last_name?: string | null
          metadata?: Json | null
          name?: string
          notes?: string | null
          phone?: string | null
          status?: string
          tags?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      mlt_pipelines: {
        Row: {
          color: string
          created_at: string
          custom_columns: NonNullable<Json>
          department: string
          description: string | null
          email_alias: string | null
          icon: string | null
          id: string
          is_active: boolean | null
          is_default: boolean
          name: string
          position: number | null
          sort_order: number
          stages: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          custom_columns?: NonNullable<Json>
          department: string
          description?: string | null
          email_alias?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          is_default?: boolean
          name: string
          position?: number | null
          sort_order?: number
          stages?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          color?: string
          created_at?: string
          custom_columns?: NonNullable<Json>
          department?: string
          description?: string | null
          email_alias?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          is_default?: boolean
          name?: string
          position?: number | null
          sort_order?: number
          stages?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      mlt_profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          first_name: string | null
          id: string
          job_title: string | null
          last_name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          first_name?: string | null
          id: string
          job_title?: string | null
          last_name?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          first_name?: string | null
          id?: string
          job_title?: string | null
          last_name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      mlt_ticket_activities: {
        Row: {
          created_at: string
          details: NonNullable<Json>
          id: string
          kind: string
          ticket_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          kind: string
          ticket_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          kind?: string
          ticket_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mlt_ticket_activities_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "mlt_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      mlt_ticket_attachments: {
        Row: {
          content_type: string
          created_at: string
          filename: string
          id: string
          message_id: string | null
          size_bytes: number
          storage_path: string
          ticket_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content_type: string
          created_at?: string
          filename: string
          id?: string
          message_id?: string | null
          size_bytes?: number
          storage_path: string
          ticket_id: string
          user_id: string
        }
        Update: {
          content_type?: string
          created_at?: string
          filename?: string
          id?: string
          message_id?: string | null
          size_bytes?: number
          storage_path?: string
          ticket_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mlt_ticket_attachments_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "mlt_ticket_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mlt_ticket_attachments_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "mlt_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      mlt_ticket_messages: {
        Row: {
          body_text: string
          created_at: string
          direction: string
          from_address: string | null
          from_name: string | null
          id: string
          is_internal: boolean
          message_id: string | null
          raw_email: string | null
          recipient_email: string | null
          sender_email: string | null
          subject: string | null
          ticket_id: string
          to_address: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body_text: string
          created_at?: string
          direction: string
          from_address?: string | null
          from_name?: string | null
          id?: string
          is_internal?: boolean
          message_id?: string | null
          raw_email?: string | null
          recipient_email?: string | null
          sender_email?: string | null
          subject?: string | null
          ticket_id: string
          to_address?: string | null
          user_id: string
        }
        Update: {
          body_text?: string
          created_at?: string
          direction?: string
          from_address?: string | null
          from_name?: string | null
          id?: string
          is_internal?: boolean
          message_id?: string | null
          raw_email?: string | null
          recipient_email?: string | null
          sender_email?: string | null
          subject?: string | null
          ticket_id?: string
          to_address?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mlt_ticket_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "mlt_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      mlt_tickets: {
        Row: {
          ai_detected: string | null
          ai_missing_info: string | null
          ai_status: string | null
          ai_suggested_response: string | null
          ai_summary: string | null
          archived_at: string | null
          assigned_to: string | null
          auto_reminder_count: number | null
          body_html: string | null
          body_text: string | null
          channel: string
          client_id: string | null
          closed_at: string | null
          column_id: string | null
          created_at: string
          created_by: string | null
          custom_fields: NonNullable<Json>
          department: string | null
          due_date: string | null
          first_response_at: string | null
          id: string
          last_auto_reminder_at: string | null
          last_message_at: string
          mailgun_message_id: string | null
          pipeline_id: string | null
          priority: string
          rating: number | null
          raw_email: string | null
          raw_headers: Json | null
          received_at: string | null
          recipient_email: string | null
          reopen_count: number
          resolved_at: string | null
          sender_email: string | null
          sla_due_at: string | null
          source: string | null
          stage: string
          status: string
          subject: string
          tags: string[]
          ticket_number: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_detected?: string | null
          ai_missing_info?: string | null
          ai_status?: string | null
          ai_suggested_response?: string | null
          ai_summary?: string | null
          archived_at?: string | null
          assigned_to?: string | null
          auto_reminder_count?: number | null
          body_html?: string | null
          body_text?: string | null
          channel?: string
          client_id?: string | null
          closed_at?: string | null
          column_id?: string | null
          created_at?: string
          created_by?: string | null
          custom_fields?: NonNullable<Json>
          department?: string | null
          due_date?: string | null
          first_response_at?: string | null
          id?: string
          last_auto_reminder_at?: string | null
          last_message_at?: string
          mailgun_message_id?: string | null
          pipeline_id?: string | null
          priority?: string
          rating?: number | null
          raw_email?: string | null
          raw_headers?: Json | null
          received_at?: string | null
          recipient_email?: string | null
          reopen_count?: number
          resolved_at?: string | null
          sender_email?: string | null
          sla_due_at?: string | null
          source?: string | null
          stage?: string
          status?: string
          subject: string
          tags?: string[]
          ticket_number: number
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_detected?: string | null
          ai_missing_info?: string | null
          ai_status?: string | null
          ai_suggested_response?: string | null
          ai_summary?: string | null
          archived_at?: string | null
          assigned_to?: string | null
          auto_reminder_count?: number | null
          body_html?: string | null
          body_text?: string | null
          channel?: string
          client_id?: string | null
          closed_at?: string | null
          column_id?: string | null
          created_at?: string
          created_by?: string | null
          custom_fields?: NonNullable<Json>
          department?: string | null
          due_date?: string | null
          first_response_at?: string | null
          id?: string
          last_auto_reminder_at?: string | null
          last_message_at?: string
          mailgun_message_id?: string | null
          pipeline_id?: string | null
          priority?: string
          rating?: number | null
          raw_email?: string | null
          raw_headers?: Json | null
          received_at?: string | null
          recipient_email?: string | null
          reopen_count?: number
          resolved_at?: string | null
          sender_email?: string | null
          sla_due_at?: string | null
          source?: string | null
          stage?: string
          status?: string
          subject?: string
          tags?: string[]
          ticket_number?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mlt_tickets_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "mlt_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mlt_tickets_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "mlt_pipelines"
            referencedColumns: ["id"]
          },
        ]
      }
      mm_agent_actions_log: {
        Row: {
          action_label: string
          action_type: string
          agent_name: string
          args: Json | null
          attempt: number | null
          created_at: string
          duration_ms: number | null
          entity_id: string | null
          entity_type: string | null
          error: string | null
          error_detail: string | null
          id: string
          input: Json | null
          output: Json | null
          plan: Json | null
          result: Json | null
          source: string | null
          stage: string | null
          status: string
          task_id: string | null
          tool_name: string | null
          user_id: string
          verification_url: string | null
        }
        ComputedFields: never
        Insert: {
          action_label: string
          action_type: string
          agent_name: string
          args?: Json | null
          attempt?: number | null
          created_at?: string
          duration_ms?: number | null
          entity_id?: string | null
          entity_type?: string | null
          error?: string | null
          error_detail?: string | null
          id?: string
          input?: Json | null
          output?: Json | null
          plan?: Json | null
          result?: Json | null
          source?: string | null
          stage?: string | null
          status: string
          task_id?: string | null
          tool_name?: string | null
          user_id: string
          verification_url?: string | null
        }
        Update: {
          action_label?: string
          action_type?: string
          agent_name?: string
          args?: Json | null
          attempt?: number | null
          created_at?: string
          duration_ms?: number | null
          entity_id?: string | null
          entity_type?: string | null
          error?: string | null
          error_detail?: string | null
          id?: string
          input?: Json | null
          output?: Json | null
          plan?: Json | null
          result?: Json | null
          source?: string | null
          stage?: string | null
          status?: string
          task_id?: string | null
          tool_name?: string | null
          user_id?: string
          verification_url?: string | null
        }
        Relationships: []
      }
      mm_agent_conversations: {
        Row: {
          agent_name: string
          created_at: string
          id: string
          title: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_name: string
          created_at?: string
          id?: string
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          agent_name?: string
          created_at?: string
          id?: string
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      mm_agent_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          parts: Json | null
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          parts?: Json | null
          role: string
          user_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          parts?: Json | null
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mm_agent_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "mm_agent_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      mm_agent_tools: {
        Row: {
          action_name: string | null
          app: string | null
          arguments: NonNullable<Json>
          body_template: string | null
          category: string
          created_at: string
          description: string
          display_name: string
          enabled: boolean | null
          execution_mode: string
          headers: Json | null
          http_method: string | null
          icon: string | null
          id: string
          input_schema: Json | null
          is_custom: boolean
          is_system: boolean
          name: string
          output_schema: Json | null
          returns: string | null
          tool_type: string | null
          updated_at: string
          url: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_name?: string | null
          app?: string | null
          arguments?: NonNullable<Json>
          body_template?: string | null
          category: string
          created_at?: string
          description: string
          display_name: string
          enabled?: boolean | null
          execution_mode: string
          headers?: Json | null
          http_method?: string | null
          icon?: string | null
          id?: string
          input_schema?: Json | null
          is_custom?: boolean
          is_system?: boolean
          name: string
          output_schema?: Json | null
          returns?: string | null
          tool_type?: string | null
          updated_at?: string
          url?: string | null
          user_id: string
        }
        Update: {
          action_name?: string | null
          app?: string | null
          arguments?: NonNullable<Json>
          body_template?: string | null
          category?: string
          created_at?: string
          description?: string
          display_name?: string
          enabled?: boolean | null
          execution_mode?: string
          headers?: Json | null
          http_method?: string | null
          icon?: string | null
          id?: string
          input_schema?: Json | null
          is_custom?: boolean
          is_system?: boolean
          name?: string
          output_schema?: Json | null
          returns?: string | null
          tool_type?: string | null
          updated_at?: string
          url?: string | null
          user_id?: string
        }
        Relationships: []
      }
      mm_agents: {
        Row: {
          automation_id: string
          created_at: string
          id: string
          instructions: string
          model: string
          name: string
          order: number
          role: string | null
          services: string[]
          tools: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          automation_id: string
          created_at?: string
          id?: string
          instructions: string
          model: string
          name: string
          order?: number
          role?: string | null
          services?: string[]
          tools?: NonNullable<Json>
        }
        Update: {
          automation_id?: string
          created_at?: string
          id?: string
          instructions?: string
          model?: string
          name?: string
          order?: number
          role?: string | null
          services?: string[]
          tools?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "mm_agents_automation_id_fkey"
            columns: ["automation_id"]
            isOneToOne: false
            referencedRelation: "mm_automations"
            referencedColumns: ["id"]
          },
        ]
      }
      mm_automations: {
        Row: {
          created_at: string
          description: string | null
          id: string
          model: string
          name: string
          prompt: string | null
          state: NonNullable<Json>
          status: Database["public"]["Enums"]["automation_status"]
          timezone: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          model: string
          name: string
          prompt?: string | null
          state?: NonNullable<Json>
          status: Database["public"]["Enums"]["automation_status"]
          timezone: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          model?: string
          name?: string
          prompt?: string | null
          state?: NonNullable<Json>
          status?: Database["public"]["Enums"]["automation_status"]
          timezone?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      mm_cron_logs: {
        Row: {
          automation_id: string
          created_at: string
          duration_ms: number | null
          error: string | null
          execution_id: string | null
          frequency: string | null
          id: string
          invoices_found: number | null
          next_run_at: string | null
          overdue_found: number | null
          payload: Json | null
          ran_at: string
          reason: string | null
          reminders_sent: number | null
          status: string
          trigger: string | null
          trigger_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          automation_id: string
          created_at?: string
          duration_ms?: number | null
          error?: string | null
          execution_id?: string | null
          frequency?: string | null
          id?: string
          invoices_found?: number | null
          next_run_at?: string | null
          overdue_found?: number | null
          payload?: Json | null
          ran_at: string
          reason?: string | null
          reminders_sent?: number | null
          status: string
          trigger?: string | null
          trigger_id: string
          user_id: string
        }
        Update: {
          automation_id?: string
          created_at?: string
          duration_ms?: number | null
          error?: string | null
          execution_id?: string | null
          frequency?: string | null
          id?: string
          invoices_found?: number | null
          next_run_at?: string | null
          overdue_found?: number | null
          payload?: Json | null
          ran_at?: string
          reason?: string | null
          reminders_sent?: number | null
          status?: string
          trigger?: string | null
          trigger_id?: string
          user_id?: string
        }
        Relationships: []
      }
      mm_cron_tokens: {
        Row: {
          id: number
          token: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          token: string
        }
        Update: {
          id?: number
          token?: string
        }
        Relationships: []
      }
      mm_debug_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          payload: Json | null
          role: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          payload?: Json | null
          role: string
          session_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          payload?: Json | null
          role?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mm_debug_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "mm_debug_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      mm_debug_sessions: {
        Row: {
          attempts: Json | null
          automation_id: string
          created_at: string
          current_agent_id: string | null
          ended_at: string | null
          execution_id: string | null
          id: string
          issue: string | null
          mode: string
          plan: Json | null
          state: NonNullable<Json>
          status: string
          step_index: number
          summary: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: Json | null
          automation_id: string
          created_at?: string
          current_agent_id?: string | null
          ended_at?: string | null
          execution_id?: string | null
          id?: string
          issue?: string | null
          mode: string
          plan?: Json | null
          state?: NonNullable<Json>
          status: string
          step_index?: number
          summary?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          attempts?: Json | null
          automation_id?: string
          created_at?: string
          current_agent_id?: string | null
          ended_at?: string | null
          execution_id?: string | null
          id?: string
          issue?: string | null
          mode?: string
          plan?: Json | null
          state?: NonNullable<Json>
          status?: string
          step_index?: number
          summary?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mm_debug_sessions_automation_id_fkey"
            columns: ["automation_id"]
            isOneToOne: false
            referencedRelation: "mm_automations"
            referencedColumns: ["id"]
          },
        ]
      }
      mm_execution_actions: {
        Row: {
          agent_name: string | null
          attempts: number | null
          duration_ms: number | null
          error: string | null
          execution_id: string
          finished_at: string | null
          id: string
          input: Json | null
          label: string
          output: Json | null
          started_at: string
          status: string
          tool: string | null
        }
        ComputedFields: never
        Insert: {
          agent_name?: string | null
          attempts?: number | null
          duration_ms?: number | null
          error?: string | null
          execution_id: string
          finished_at?: string | null
          id?: string
          input?: Json | null
          label: string
          output?: Json | null
          started_at: string
          status: string
          tool?: string | null
        }
        Update: {
          agent_name?: string | null
          attempts?: number | null
          duration_ms?: number | null
          error?: string | null
          execution_id?: string
          finished_at?: string | null
          id?: string
          input?: Json | null
          label?: string
          output?: Json | null
          started_at?: string
          status?: string
          tool?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mm_execution_actions_execution_id_fkey"
            columns: ["execution_id"]
            isOneToOne: false
            referencedRelation: "mm_executions"
            referencedColumns: ["id"]
          },
        ]
      }
      mm_execution_costs: {
        Row: {
          automation_id: string
          cost_usd: number
          created_at: string
          execution_id: string
          id: string
          input_tokens: number
          model: string
          output_tokens: number
          provider: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          automation_id: string
          cost_usd?: number
          created_at?: string
          execution_id: string
          id?: string
          input_tokens?: number
          model: string
          output_tokens?: number
          provider: string
          user_id: string
        }
        Update: {
          automation_id?: string
          cost_usd?: number
          created_at?: string
          execution_id?: string
          id?: string
          input_tokens?: number
          model?: string
          output_tokens?: number
          provider?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mm_execution_costs_automation_id_fkey"
            columns: ["automation_id"]
            isOneToOne: false
            referencedRelation: "mm_automations"
            referencedColumns: ["id"]
          },
        ]
      }
      mm_execution_logs: {
        Row: {
          agent_id: string | null
          created_at: string
          execution_id: string
          id: string
          level: string
          message: string
          payload: Json | null
          step: number
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          created_at?: string
          execution_id: string
          id?: string
          level: string
          message: string
          payload?: Json | null
          step?: number
        }
        Update: {
          agent_id?: string | null
          created_at?: string
          execution_id?: string
          id?: string
          level?: string
          message?: string
          payload?: Json | null
          step?: number
        }
        Relationships: [
          {
            foreignKeyName: "mm_execution_logs_execution_id_fkey"
            columns: ["execution_id"]
            isOneToOne: false
            referencedRelation: "mm_executions"
            referencedColumns: ["id"]
          },
        ]
      }
      mm_executions: {
        Row: {
          automation_id: string
          error: string | null
          finished_at: string | null
          id: string
          input: NonNullable<Json>
          output: Json | null
          started_at: string
          status: Database["public"]["Enums"]["execution_status"]
          trigger_id: string | null
        }
        ComputedFields: never
        Insert: {
          automation_id: string
          error?: string | null
          finished_at?: string | null
          id?: string
          input?: NonNullable<Json>
          output?: Json | null
          started_at: string
          status: Database["public"]["Enums"]["execution_status"]
          trigger_id?: string | null
        }
        Update: {
          automation_id?: string
          error?: string | null
          finished_at?: string | null
          id?: string
          input?: NonNullable<Json>
          output?: Json | null
          started_at?: string
          status?: Database["public"]["Enums"]["execution_status"]
          trigger_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mm_executions_automation_id_fkey"
            columns: ["automation_id"]
            isOneToOne: false
            referencedRelation: "mm_automations"
            referencedColumns: ["id"]
          },
        ]
      }
      mm_schedules: {
        Row: {
          day_of_month: number
          enabled: boolean
          frequency: string
          hour_utc: number
          interval_minutes: number
          last_run_at: string | null
          minute_utc: number
          updated_at: string
          user_id: string
          weekday: number
        }
        ComputedFields: never
        Insert: {
          day_of_month?: number
          enabled?: boolean
          frequency: string
          hour_utc?: number
          interval_minutes?: number
          last_run_at?: string | null
          minute_utc?: number
          updated_at?: string
          user_id: string
          weekday?: number
        }
        Update: {
          day_of_month?: number
          enabled?: boolean
          frequency?: string
          hour_utc?: number
          interval_minutes?: number
          last_run_at?: string | null
          minute_utc?: number
          updated_at?: string
          user_id?: string
          weekday?: number
        }
        Relationships: []
      }
      mm_tick_logs: {
        Row: {
          duration_ms: number
          error: string | null
          id: string
          launched_count: number
          ran_at: string
          results: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          duration_ms: number
          error?: string | null
          id?: string
          launched_count?: number
          ran_at: string
          results?: NonNullable<Json>
        }
        Update: {
          duration_ms?: number
          error?: string | null
          id?: string
          launched_count?: number
          ran_at?: string
          results?: NonNullable<Json>
        }
        Relationships: []
      }
      mm_triggers: {
        Row: {
          automation_id: string
          config: NonNullable<Json>
          consecutive_failures: number | null
          created_at: string
          cron_expr: string | null
          enabled: boolean
          id: string
          last_error: string | null
          last_run_at: string | null
          next_run_at: string | null
          type: Database["public"]["Enums"]["trigger_type"]
        }
        ComputedFields: never
        Insert: {
          automation_id: string
          config?: NonNullable<Json>
          consecutive_failures?: number | null
          created_at?: string
          cron_expr?: string | null
          enabled?: boolean
          id?: string
          last_error?: string | null
          last_run_at?: string | null
          next_run_at?: string | null
          type: Database["public"]["Enums"]["trigger_type"]
        }
        Update: {
          automation_id?: string
          config?: NonNullable<Json>
          consecutive_failures?: number | null
          created_at?: string
          cron_expr?: string | null
          enabled?: boolean
          id?: string
          last_error?: string | null
          last_run_at?: string | null
          next_run_at?: string | null
          type?: Database["public"]["Enums"]["trigger_type"]
        }
        Relationships: [
          {
            foreignKeyName: "mm_triggers_automation_id_fkey"
            columns: ["automation_id"]
            isOneToOne: false
            referencedRelation: "mm_automations"
            referencedColumns: ["id"]
          },
        ]
      }
      noject_audit_logs: {
        Row: {
          action: string
          changes: Json | null
          created_at: string | null
          entity_id: string
          entity_type: string
          id: string
          project_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          changes?: Json | null
          created_at?: string | null
          entity_id: string
          entity_type: string
          id?: string
          project_id?: string | null
          user_id: string
        }
        Update: {
          action?: string
          changes?: Json | null
          created_at?: string | null
          entity_id?: string
          entity_type?: string
          id?: string
          project_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      noject_calendar_events: {
        Row: {
          created_at: string | null
          description: string | null
          end_at: string
          google_event_id: string | null
          id: string
          location: string | null
          project_id: string | null
          start_at: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          end_at: string
          google_event_id?: string | null
          id?: string
          location?: string | null
          project_id?: string | null
          start_at: string
          title: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          end_at?: string
          google_event_id?: string | null
          id?: string
          location?: string | null
          project_id?: string | null
          start_at?: string
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "noject_calendar_events_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "noject_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      noject_coaching_sessions: {
        Row: {
          content: string | null
          created_at: string | null
          id: string
          messages: NonNullable<Json>
          project_id: string | null
          role: string | null
          summary: string | null
          topic: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string | null
          id?: string
          messages?: NonNullable<Json>
          project_id?: string | null
          role?: string | null
          summary?: string | null
          topic: string
          user_id: string
        }
        Update: {
          content?: string | null
          created_at?: string | null
          id?: string
          messages?: NonNullable<Json>
          project_id?: string | null
          role?: string | null
          summary?: string | null
          topic?: string
          user_id?: string
        }
        Relationships: []
      }
      noject_expenses: {
        Row: {
          ai_extracted: Json | null
          amount: number
          category: string
          created_at: string | null
          currency: string
          description: string | null
          drive_file_id: string | null
          drive_file_url: string | null
          expense_date: string
          file_id: string | null
          id: string
          project_id: string | null
          updated_at: string | null
          user_id: string
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          ai_extracted?: Json | null
          amount?: number
          category: string
          created_at?: string | null
          currency?: string
          description?: string | null
          drive_file_id?: string | null
          drive_file_url?: string | null
          expense_date: string
          file_id?: string | null
          id?: string
          project_id?: string | null
          updated_at?: string | null
          user_id: string
          vendor?: string | null
        }
        Update: {
          ai_extracted?: Json | null
          amount?: number
          category?: string
          created_at?: string | null
          currency?: string
          description?: string | null
          drive_file_id?: string | null
          drive_file_url?: string | null
          expense_date?: string
          file_id?: string | null
          id?: string
          project_id?: string | null
          updated_at?: string | null
          user_id?: string
          vendor?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "noject_expenses_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "noject_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      noject_google_connections: {
        Row: {
          access_token_ciphertext: string
          created_at: string | null
          expires_at: string
          google_email: string
          refresh_token_ciphertext: string
          scope: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token_ciphertext: string
          created_at?: string | null
          expires_at: string
          google_email: string
          refresh_token_ciphertext: string
          scope: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          access_token_ciphertext?: string
          created_at?: string | null
          expires_at?: string
          google_email?: string
          refresh_token_ciphertext?: string
          scope?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      noject_meeting_transcripts: {
        Row: {
          action_items: Json | null
          audio_name: string | null
          created_at: string | null
          drive_file_id: string | null
          drive_file_url: string | null
          extracted_tasks: Json | null
          file_id: string | null
          id: string
          key_decisions: Json | null
          project_id: string | null
          summary: string | null
          title: string
          transcript: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_items?: Json | null
          audio_name?: string | null
          created_at?: string | null
          drive_file_id?: string | null
          drive_file_url?: string | null
          extracted_tasks?: Json | null
          file_id?: string | null
          id?: string
          key_decisions?: Json | null
          project_id?: string | null
          summary?: string | null
          title: string
          transcript: string
          user_id: string
        }
        Update: {
          action_items?: Json | null
          audio_name?: string | null
          created_at?: string | null
          drive_file_id?: string | null
          drive_file_url?: string | null
          extracted_tasks?: Json | null
          file_id?: string | null
          id?: string
          key_decisions?: Json | null
          project_id?: string | null
          summary?: string | null
          title?: string
          transcript?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "noject_meeting_transcripts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "noject_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      noject_notifications: {
        Row: {
          created_at: string | null
          id: string
          is_read: boolean
          link: string | null
          message: string
          meta: Json | null
          project_id: string | null
          read: boolean | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_read?: boolean
          link?: string | null
          message: string
          meta?: Json | null
          project_id?: string | null
          read?: boolean | null
          title: string
          type?: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          is_read?: boolean
          link?: string | null
          message?: string
          meta?: Json | null
          project_id?: string | null
          read?: boolean | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      noject_project_files: {
        Row: {
          created_at: string | null
          folder: string | null
          id: string
          mime_type: string
          name: string
          project_id: string
          size_bytes: number
          source: string
          storage_path: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          folder?: string | null
          id?: string
          mime_type: string
          name: string
          project_id: string
          size_bytes?: number
          source?: string
          storage_path: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          folder?: string | null
          id?: string
          mime_type?: string
          name?: string
          project_id?: string
          size_bytes?: number
          source?: string
          storage_path?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "noject_project_files_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "noject_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      noject_projects: {
        Row: {
          ai_insights: string | null
          ai_plan: Json | null
          budget: number | null
          calendar_id: string | null
          color: string | null
          created_at: string | null
          description: string | null
          doc_id: string | null
          doc_url: string | null
          drive_folder_id: string | null
          drive_folder_url: string | null
          end_date: string | null
          health_data: Json | null
          health_score: number | null
          health_updated_at: string | null
          icon: string | null
          id: string
          insights_updated_at: string | null
          monte_carlo: Json | null
          name: string
          objective: string | null
          phase: Database["public"]["Enums"]["noject_project_phase"]
          progress: number | null
          sheet_id: string | null
          sheet_url: string | null
          start_date: string | null
          status: Database["public"]["Enums"]["noject_project_status"]
          strategic_alignment: string | null
          tags: string[] | null
          target_date: string | null
          tasklist_id: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_insights?: string | null
          ai_plan?: Json | null
          budget?: number | null
          calendar_id?: string | null
          color?: string | null
          created_at?: string | null
          description?: string | null
          doc_id?: string | null
          doc_url?: string | null
          drive_folder_id?: string | null
          drive_folder_url?: string | null
          end_date?: string | null
          health_data?: Json | null
          health_score?: number | null
          health_updated_at?: string | null
          icon?: string | null
          id?: string
          insights_updated_at?: string | null
          monte_carlo?: Json | null
          name: string
          objective?: string | null
          phase?: Database["public"]["Enums"]["noject_project_phase"]
          progress?: number | null
          sheet_id?: string | null
          sheet_url?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["noject_project_status"]
          strategic_alignment?: string | null
          tags?: string[] | null
          target_date?: string | null
          tasklist_id?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          ai_insights?: string | null
          ai_plan?: Json | null
          budget?: number | null
          calendar_id?: string | null
          color?: string | null
          created_at?: string | null
          description?: string | null
          doc_id?: string | null
          doc_url?: string | null
          drive_folder_id?: string | null
          drive_folder_url?: string | null
          end_date?: string | null
          health_data?: Json | null
          health_score?: number | null
          health_updated_at?: string | null
          icon?: string | null
          id?: string
          insights_updated_at?: string | null
          monte_carlo?: Json | null
          name?: string
          objective?: string | null
          phase?: Database["public"]["Enums"]["noject_project_phase"]
          progress?: number | null
          sheet_id?: string | null
          sheet_url?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["noject_project_status"]
          strategic_alignment?: string | null
          tags?: string[] | null
          target_date?: string | null
          tasklist_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      noject_tasks: {
        Row: {
          actual_hours: number | null
          color: string | null
          completed_at: string | null
          created_at: string | null
          dependency_ids: string[] | null
          description: string | null
          due_date: string | null
          estimated_hours: number | null
          google_task_id: string | null
          icon: string | null
          id: string
          notes: string | null
          parent_task_id: string | null
          position: number
          priority: Database["public"]["Enums"]["noject_task_priority"]
          project_id: string | null
          start_date: string | null
          status: Database["public"]["Enums"]["noject_task_status"]
          tags: string[] | null
          title: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actual_hours?: number | null
          color?: string | null
          completed_at?: string | null
          created_at?: string | null
          dependency_ids?: string[] | null
          description?: string | null
          due_date?: string | null
          estimated_hours?: number | null
          google_task_id?: string | null
          icon?: string | null
          id?: string
          notes?: string | null
          parent_task_id?: string | null
          position?: number
          priority?: Database["public"]["Enums"]["noject_task_priority"]
          project_id?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["noject_task_status"]
          tags?: string[] | null
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          actual_hours?: number | null
          color?: string | null
          completed_at?: string | null
          created_at?: string | null
          dependency_ids?: string[] | null
          description?: string | null
          due_date?: string | null
          estimated_hours?: number | null
          google_task_id?: string | null
          icon?: string | null
          id?: string
          notes?: string | null
          parent_task_id?: string | null
          position?: number
          priority?: Database["public"]["Enums"]["noject_task_priority"]
          project_id?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["noject_task_status"]
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "noject_tasks_parent_task_id_fkey"
            columns: ["parent_task_id"]
            isOneToOne: false
            referencedRelation: "noject_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "noject_tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "noject_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      noject_time_entries: {
        Row: {
          created_at: string | null
          duration_seconds: number
          ended_at: string | null
          id: string
          note: string | null
          project_id: string | null
          started_at: string
          task_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          duration_seconds?: number
          ended_at?: string | null
          id?: string
          note?: string | null
          project_id?: string | null
          started_at?: string
          task_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          duration_seconds?: number
          ended_at?: string | null
          id?: string
          note?: string | null
          project_id?: string | null
          started_at?: string
          task_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "noject_time_entries_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "noject_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "noject_time_entries_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "noject_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      noject_user_settings: {
        Row: {
          ai_model: string
          created_at: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_model?: string
          created_at?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          ai_model?: string
          created_at?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      nxj_company_reports: {
        Row: {
          activities: string[] | null
          company: string | null
          company_name: string
          created_at: string
          culture: string | null
          culture_summary: string | null
          domain: string | null
          employee_count_approx: string | null
          financial_health: string | null
          founded: string | null
          funding_summary: string | null
          glassdoor_rating: number | null
          headquarters: string | null
          id: string
          industry: string | null
          interview_questions: string[] | null
          interview_tips: NonNullable<Json>
          key_executives: NonNullable<Json>
          key_people: Json | null
          known_benefits: NonNullable<Json>
          known_tech_stack: NonNullable<Json>
          location: string | null
          news: string[] | null
          offer_id: string | null
          overview: string | null
          products: string[] | null
          pros_cons: NonNullable<Json>
          questions_to_ask: string[] | null
          raw_notes: string | null
          recent_news: NonNullable<Json>
          red_flags: NonNullable<Json>
          reputation_summary: string | null
          risks: string[] | null
          sector: string | null
          size: string | null
          sources: string[] | null
          sources_used: NonNullable<Json>
          status: string | null
          stock_symbol: string | null
          strengths: string[] | null
          talking_points: string[] | null
          updated_at: string
          user_id: string
          values_list: NonNullable<Json>
          website: string | null
        }
        ComputedFields: never
        Insert: {
          activities?: string[] | null
          company?: string | null
          company_name: string
          created_at?: string
          culture?: string | null
          culture_summary?: string | null
          domain?: string | null
          employee_count_approx?: string | null
          financial_health?: string | null
          founded?: string | null
          funding_summary?: string | null
          glassdoor_rating?: number | null
          headquarters?: string | null
          id?: string
          industry?: string | null
          interview_questions?: string[] | null
          interview_tips?: NonNullable<Json>
          key_executives?: NonNullable<Json>
          key_people?: Json | null
          known_benefits?: NonNullable<Json>
          known_tech_stack?: NonNullable<Json>
          location?: string | null
          news?: string[] | null
          offer_id?: string | null
          overview?: string | null
          products?: string[] | null
          pros_cons?: NonNullable<Json>
          questions_to_ask?: string[] | null
          raw_notes?: string | null
          recent_news?: NonNullable<Json>
          red_flags?: NonNullable<Json>
          reputation_summary?: string | null
          risks?: string[] | null
          sector?: string | null
          size?: string | null
          sources?: string[] | null
          sources_used?: NonNullable<Json>
          status?: string | null
          stock_symbol?: string | null
          strengths?: string[] | null
          talking_points?: string[] | null
          updated_at?: string
          user_id: string
          values_list?: NonNullable<Json>
          website?: string | null
        }
        Update: {
          activities?: string[] | null
          company?: string | null
          company_name?: string
          created_at?: string
          culture?: string | null
          culture_summary?: string | null
          domain?: string | null
          employee_count_approx?: string | null
          financial_health?: string | null
          founded?: string | null
          funding_summary?: string | null
          glassdoor_rating?: number | null
          headquarters?: string | null
          id?: string
          industry?: string | null
          interview_questions?: string[] | null
          interview_tips?: NonNullable<Json>
          key_executives?: NonNullable<Json>
          key_people?: Json | null
          known_benefits?: NonNullable<Json>
          known_tech_stack?: NonNullable<Json>
          location?: string | null
          news?: string[] | null
          offer_id?: string | null
          overview?: string | null
          products?: string[] | null
          pros_cons?: NonNullable<Json>
          questions_to_ask?: string[] | null
          raw_notes?: string | null
          recent_news?: NonNullable<Json>
          red_flags?: NonNullable<Json>
          reputation_summary?: string | null
          risks?: string[] | null
          sector?: string | null
          size?: string | null
          sources?: string[] | null
          sources_used?: NonNullable<Json>
          status?: string | null
          stock_symbol?: string | null
          strengths?: string[] | null
          talking_points?: string[] | null
          updated_at?: string
          user_id?: string
          values_list?: NonNullable<Json>
          website?: string | null
        }
        Relationships: []
      }
      nxj_offers: {
        Row: {
          company: string | null
          contract_type: string | null
          cover_letter_hook: string | null
          created_at: string
          description: string | null
          experience_level: string | null
          favorite: boolean | null
          fetched_at: string | null
          fingerprint: string | null
          fit_strengths: NonNullable<Json>
          fit_weaknesses: NonNullable<Json>
          id: string
          interview_prep: NonNullable<Json>
          interview_tips: string[] | null
          is_favorite: boolean
          is_new: boolean
          is_pinned: boolean
          keyword_gaps: string[] | null
          keyword_matches: string[] | null
          location: string | null
          match_type: string | null
          matching_skills: string[] | null
          missing_skills: string[] | null
          notes: string | null
          posted_at: string | null
          published_date: string | null
          raw_data: NonNullable<Json>
          reasoning: string | null
          recruiter_email: string | null
          recruiter_name: string | null
          region_match: boolean | null
          remote: string | null
          remote_policy: string | null
          requirements: NonNullable<Json>
          responsibilities: NonNullable<Json>
          risks: string[] | null
          salary: string | null
          salary_max: number | null
          salary_min: number | null
          salary_raw: string | null
          score: number | null
          score_breakdown: NonNullable<Json>
          search_id: string | null
          sector: string | null
          seniority: string | null
          skills_matched: NonNullable<Json>
          skills_missing: NonNullable<Json>
          source: string | null
          source_domain: string | null
          source_url: string | null
          status: string
          strengths: string[] | null
          summary: string | null
          title: string
          updated_at: string
          url: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          contract_type?: string | null
          cover_letter_hook?: string | null
          created_at?: string
          description?: string | null
          experience_level?: string | null
          favorite?: boolean | null
          fetched_at?: string | null
          fingerprint?: string | null
          fit_strengths?: NonNullable<Json>
          fit_weaknesses?: NonNullable<Json>
          id?: string
          interview_prep?: NonNullable<Json>
          interview_tips?: string[] | null
          is_favorite?: boolean
          is_new?: boolean
          is_pinned?: boolean
          keyword_gaps?: string[] | null
          keyword_matches?: string[] | null
          location?: string | null
          match_type?: string | null
          matching_skills?: string[] | null
          missing_skills?: string[] | null
          notes?: string | null
          posted_at?: string | null
          published_date?: string | null
          raw_data?: NonNullable<Json>
          reasoning?: string | null
          recruiter_email?: string | null
          recruiter_name?: string | null
          region_match?: boolean | null
          remote?: string | null
          remote_policy?: string | null
          requirements?: NonNullable<Json>
          responsibilities?: NonNullable<Json>
          risks?: string[] | null
          salary?: string | null
          salary_max?: number | null
          salary_min?: number | null
          salary_raw?: string | null
          score?: number | null
          score_breakdown?: NonNullable<Json>
          search_id?: string | null
          sector?: string | null
          seniority?: string | null
          skills_matched?: NonNullable<Json>
          skills_missing?: NonNullable<Json>
          source?: string | null
          source_domain?: string | null
          source_url?: string | null
          status?: string
          strengths?: string[] | null
          summary?: string | null
          title: string
          updated_at?: string
          url?: string | null
          user_id: string
        }
        Update: {
          company?: string | null
          contract_type?: string | null
          cover_letter_hook?: string | null
          created_at?: string
          description?: string | null
          experience_level?: string | null
          favorite?: boolean | null
          fetched_at?: string | null
          fingerprint?: string | null
          fit_strengths?: NonNullable<Json>
          fit_weaknesses?: NonNullable<Json>
          id?: string
          interview_prep?: NonNullable<Json>
          interview_tips?: string[] | null
          is_favorite?: boolean
          is_new?: boolean
          is_pinned?: boolean
          keyword_gaps?: string[] | null
          keyword_matches?: string[] | null
          location?: string | null
          match_type?: string | null
          matching_skills?: string[] | null
          missing_skills?: string[] | null
          notes?: string | null
          posted_at?: string | null
          published_date?: string | null
          raw_data?: NonNullable<Json>
          reasoning?: string | null
          recruiter_email?: string | null
          recruiter_name?: string | null
          region_match?: boolean | null
          remote?: string | null
          remote_policy?: string | null
          requirements?: NonNullable<Json>
          responsibilities?: NonNullable<Json>
          risks?: string[] | null
          salary?: string | null
          salary_max?: number | null
          salary_min?: number | null
          salary_raw?: string | null
          score?: number | null
          score_breakdown?: NonNullable<Json>
          search_id?: string | null
          sector?: string | null
          seniority?: string | null
          skills_matched?: NonNullable<Json>
          skills_missing?: NonNullable<Json>
          source?: string | null
          source_domain?: string | null
          source_url?: string | null
          status?: string
          strengths?: string[] | null
          summary?: string | null
          title?: string
          updated_at?: string
          url?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "nxj_offers_search_id_fkey"
            columns: ["search_id"]
            isOneToOne: false
            referencedRelation: "nxj_searches"
            referencedColumns: ["id"]
          },
        ]
      }
      nxj_preferences: {
        Row: {
          brief: string | null
          company_size: string[] | null
          company_sizes: NonNullable<Json>
          contract_types: NonNullable<Json>
          created_at: string
          custom_keywords: NonNullable<Json>
          dealbreakers: NonNullable<Json>
          departments: NonNullable<Json>
          excluded_companies: NonNullable<Json>
          excluded_keywords: NonNullable<Json>
          excluded_locations: NonNullable<Json>
          exclusions: string[] | null
          experience_levels: NonNullable<Json>
          experience_max: number | null
          experience_min: number | null
          flexibility: string | null
          freshness: string | null
          has_onboarded: boolean
          id: string
          include_similar: boolean | null
          industries: NonNullable<Json>
          is_active: boolean
          keywords: string[] | null
          languages: NonNullable<Json>
          locations: NonNullable<Json>
          max_commute_minutes: number | null
          min_results: number | null
          min_salary: number | null
          notes: string | null
          preferred_benefits: NonNullable<Json>
          preferred_culture: NonNullable<Json>
          region: string | null
          region_strict: boolean | null
          remote: string | null
          remote_preferences: NonNullable<Json>
          salary_currency: string
          sector: string | null
          sectors: string[] | null
          seniority: string[] | null
          target_role: string | null
          target_roles: NonNullable<Json>
          updated_at: string
          user_id: string
          visa_sponsorship: boolean
        }
        ComputedFields: never
        Insert: {
          brief?: string | null
          company_size?: string[] | null
          company_sizes?: NonNullable<Json>
          contract_types?: NonNullable<Json>
          created_at?: string
          custom_keywords?: NonNullable<Json>
          dealbreakers?: NonNullable<Json>
          departments?: NonNullable<Json>
          excluded_companies?: NonNullable<Json>
          excluded_keywords?: NonNullable<Json>
          excluded_locations?: NonNullable<Json>
          exclusions?: string[] | null
          experience_levels?: NonNullable<Json>
          experience_max?: number | null
          experience_min?: number | null
          flexibility?: string | null
          freshness?: string | null
          has_onboarded?: boolean
          id?: string
          include_similar?: boolean | null
          industries?: NonNullable<Json>
          is_active?: boolean
          keywords?: string[] | null
          languages?: NonNullable<Json>
          locations?: NonNullable<Json>
          max_commute_minutes?: number | null
          min_results?: number | null
          min_salary?: number | null
          notes?: string | null
          preferred_benefits?: NonNullable<Json>
          preferred_culture?: NonNullable<Json>
          region?: string | null
          region_strict?: boolean | null
          remote?: string | null
          remote_preferences?: NonNullable<Json>
          salary_currency?: string
          sector?: string | null
          sectors?: string[] | null
          seniority?: string[] | null
          target_role?: string | null
          target_roles?: NonNullable<Json>
          updated_at?: string
          user_id: string
          visa_sponsorship?: boolean
        }
        Update: {
          brief?: string | null
          company_size?: string[] | null
          company_sizes?: NonNullable<Json>
          contract_types?: NonNullable<Json>
          created_at?: string
          custom_keywords?: NonNullable<Json>
          dealbreakers?: NonNullable<Json>
          departments?: NonNullable<Json>
          excluded_companies?: NonNullable<Json>
          excluded_keywords?: NonNullable<Json>
          excluded_locations?: NonNullable<Json>
          exclusions?: string[] | null
          experience_levels?: NonNullable<Json>
          experience_max?: number | null
          experience_min?: number | null
          flexibility?: string | null
          freshness?: string | null
          has_onboarded?: boolean
          id?: string
          include_similar?: boolean | null
          industries?: NonNullable<Json>
          is_active?: boolean
          keywords?: string[] | null
          languages?: NonNullable<Json>
          locations?: NonNullable<Json>
          max_commute_minutes?: number | null
          min_results?: number | null
          min_salary?: number | null
          notes?: string | null
          preferred_benefits?: NonNullable<Json>
          preferred_culture?: NonNullable<Json>
          region?: string | null
          region_strict?: boolean | null
          remote?: string | null
          remote_preferences?: NonNullable<Json>
          salary_currency?: string
          sector?: string | null
          sectors?: string[] | null
          seniority?: string[] | null
          target_role?: string | null
          target_roles?: NonNullable<Json>
          updated_at?: string
          user_id?: string
          visa_sponsorship?: boolean
        }
        Relationships: []
      }
      nxj_profiles: {
        Row: {
          career_summary: string | null
          certifications: NonNullable<Json>
          completion: number | null
          cover_letter_filename: string | null
          cover_letter_text: string | null
          created_at: string
          cv_file_name: string | null
          cv_file_size: number | null
          cv_filename: string | null
          cv_parsed_data: NonNullable<Json>
          cv_raw_text: string | null
          cv_storage_path: string | null
          cv_text: string | null
          cv_uploaded_at: string | null
          education: NonNullable<Json>
          educations: Json | null
          email: string | null
          experience_years: number | null
          experiences: NonNullable<Json>
          full_name: string
          headline: string | null
          id: string
          is_active: boolean
          languages: NonNullable<Json>
          links: Json | null
          location: string | null
          motivations: string | null
          parsed_skills: NonNullable<Json>
          phone: string | null
          portfolio_url: string | null
          raw_text: string | null
          skills: string[] | null
          soft_skills: string[] | null
          summary: string | null
          updated_at: string
          user_id: string
          years_experience: number | null
        }
        ComputedFields: never
        Insert: {
          career_summary?: string | null
          certifications?: NonNullable<Json>
          completion?: number | null
          cover_letter_filename?: string | null
          cover_letter_text?: string | null
          created_at?: string
          cv_file_name?: string | null
          cv_file_size?: number | null
          cv_filename?: string | null
          cv_parsed_data?: NonNullable<Json>
          cv_raw_text?: string | null
          cv_storage_path?: string | null
          cv_text?: string | null
          cv_uploaded_at?: string | null
          education?: NonNullable<Json>
          educations?: Json | null
          email?: string | null
          experience_years?: number | null
          experiences?: NonNullable<Json>
          full_name: string
          headline?: string | null
          id?: string
          is_active?: boolean
          languages?: NonNullable<Json>
          links?: Json | null
          location?: string | null
          motivations?: string | null
          parsed_skills?: NonNullable<Json>
          phone?: string | null
          portfolio_url?: string | null
          raw_text?: string | null
          skills?: string[] | null
          soft_skills?: string[] | null
          summary?: string | null
          updated_at?: string
          user_id: string
          years_experience?: number | null
        }
        Update: {
          career_summary?: string | null
          certifications?: NonNullable<Json>
          completion?: number | null
          cover_letter_filename?: string | null
          cover_letter_text?: string | null
          created_at?: string
          cv_file_name?: string | null
          cv_file_size?: number | null
          cv_filename?: string | null
          cv_parsed_data?: NonNullable<Json>
          cv_raw_text?: string | null
          cv_storage_path?: string | null
          cv_text?: string | null
          cv_uploaded_at?: string | null
          education?: NonNullable<Json>
          educations?: Json | null
          email?: string | null
          experience_years?: number | null
          experiences?: NonNullable<Json>
          full_name?: string
          headline?: string | null
          id?: string
          is_active?: boolean
          languages?: NonNullable<Json>
          links?: Json | null
          location?: string | null
          motivations?: string | null
          parsed_skills?: NonNullable<Json>
          phone?: string | null
          portfolio_url?: string | null
          raw_text?: string | null
          skills?: string[] | null
          soft_skills?: string[] | null
          summary?: string | null
          updated_at?: string
          user_id?: string
          years_experience?: number | null
        }
        Relationships: []
      }
      nxj_searches: {
        Row: {
          actual_rounds: number
          average_score: number | null
          avg_score: number | null
          brief: string | null
          created_at: string
          decisions: Json | null
          duration_ms: number | null
          error: string | null
          error_log: string | null
          finished_at: string | null
          firecrawl_scrape_count: number
          firecrawl_search_count: number
          id: string
          is_running: boolean
          llm_calls_count: number
          locations: string[] | null
          logs: string[] | null
          new_offers_count: number
          page_cursor: number
          plan: Json | null
          progress: number | null
          query: string | null
          query_params: NonNullable<Json>
          results_count: number | null
          sources: string[] | null
          sources_searched: NonNullable<Json>
          stage: string | null
          status: string
          summary: string | null
          target_role: string | null
          total_offers_found: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actual_rounds?: number
          average_score?: number | null
          avg_score?: number | null
          brief?: string | null
          created_at?: string
          decisions?: Json | null
          duration_ms?: number | null
          error?: string | null
          error_log?: string | null
          finished_at?: string | null
          firecrawl_scrape_count?: number
          firecrawl_search_count?: number
          id?: string
          is_running?: boolean
          llm_calls_count?: number
          locations?: string[] | null
          logs?: string[] | null
          new_offers_count?: number
          page_cursor?: number
          plan?: Json | null
          progress?: number | null
          query?: string | null
          query_params?: NonNullable<Json>
          results_count?: number | null
          sources?: string[] | null
          sources_searched?: NonNullable<Json>
          stage?: string | null
          status: string
          summary?: string | null
          target_role?: string | null
          total_offers_found?: number
          user_id: string
        }
        Update: {
          actual_rounds?: number
          average_score?: number | null
          avg_score?: number | null
          brief?: string | null
          created_at?: string
          decisions?: Json | null
          duration_ms?: number | null
          error?: string | null
          error_log?: string | null
          finished_at?: string | null
          firecrawl_scrape_count?: number
          firecrawl_search_count?: number
          id?: string
          is_running?: boolean
          llm_calls_count?: number
          locations?: string[] | null
          logs?: string[] | null
          new_offers_count?: number
          page_cursor?: number
          plan?: Json | null
          progress?: number | null
          query?: string | null
          query_params?: NonNullable<Json>
          results_count?: number | null
          sources?: string[] | null
          sources_searched?: NonNullable<Json>
          stage?: string | null
          status?: string
          summary?: string | null
          target_role?: string | null
          total_offers_found?: number
          user_id?: string
        }
        Relationships: []
      }
      nxj_settings: {
        Row: {
          ai_autotune: boolean
          ai_extraction_model: string
          ai_model: string
          company_research_pages: number
          concurrency: number
          country: string
          created_at: string
          dedupe_by_title: boolean
          deep_scrape_limit: number
          enforce_region: boolean
          fallback_min_score: number
          firecrawl_api_key: string | null
          firecrawl_block_ads: boolean
          firecrawl_exclude_tags: NonNullable<Json>
          firecrawl_include_tags: NonNullable<Json>
          firecrawl_max_age_ms: number
          firecrawl_mobile: boolean
          firecrawl_mode: string
          firecrawl_remove_base64: boolean
          firecrawl_search_limit: number
          firecrawl_skip_tls: boolean
          firecrawl_timeout_ms: number
          id: string
          languages: NonNullable<Json>
          max_pages_per_source: number
          max_rounds: number
          min_score: number
          only_main_content: boolean
          proxy_mode: string
          request_delay_ms: number
          respect_robots: boolean
          scoring_batch_size: number
          scrape_formats: NonNullable<Json>
          scroll_delay_ms: number
          scroll_jitter_ms: number
          scroll_steps: number
          sources: NonNullable<Json>
          updated_at: string
          user_id: string
          wait_for_ms: number
        }
        ComputedFields: never
        Insert: {
          ai_autotune?: boolean
          ai_extraction_model: string
          ai_model: string
          company_research_pages?: number
          concurrency?: number
          country: string
          created_at?: string
          dedupe_by_title?: boolean
          deep_scrape_limit?: number
          enforce_region?: boolean
          fallback_min_score?: number
          firecrawl_api_key?: string | null
          firecrawl_block_ads?: boolean
          firecrawl_exclude_tags?: NonNullable<Json>
          firecrawl_include_tags?: NonNullable<Json>
          firecrawl_max_age_ms?: number
          firecrawl_mobile?: boolean
          firecrawl_mode: string
          firecrawl_remove_base64?: boolean
          firecrawl_search_limit?: number
          firecrawl_skip_tls?: boolean
          firecrawl_timeout_ms?: number
          id?: string
          languages?: NonNullable<Json>
          max_pages_per_source?: number
          max_rounds?: number
          min_score?: number
          only_main_content?: boolean
          proxy_mode: string
          request_delay_ms?: number
          respect_robots?: boolean
          scoring_batch_size?: number
          scrape_formats?: NonNullable<Json>
          scroll_delay_ms?: number
          scroll_jitter_ms?: number
          scroll_steps?: number
          sources?: NonNullable<Json>
          updated_at?: string
          user_id: string
          wait_for_ms?: number
        }
        Update: {
          ai_autotune?: boolean
          ai_extraction_model?: string
          ai_model?: string
          company_research_pages?: number
          concurrency?: number
          country?: string
          created_at?: string
          dedupe_by_title?: boolean
          deep_scrape_limit?: number
          enforce_region?: boolean
          fallback_min_score?: number
          firecrawl_api_key?: string | null
          firecrawl_block_ads?: boolean
          firecrawl_exclude_tags?: NonNullable<Json>
          firecrawl_include_tags?: NonNullable<Json>
          firecrawl_max_age_ms?: number
          firecrawl_mobile?: boolean
          firecrawl_mode?: string
          firecrawl_remove_base64?: boolean
          firecrawl_search_limit?: number
          firecrawl_skip_tls?: boolean
          firecrawl_timeout_ms?: number
          id?: string
          languages?: NonNullable<Json>
          max_pages_per_source?: number
          max_rounds?: number
          min_score?: number
          only_main_content?: boolean
          proxy_mode?: string
          request_delay_ms?: number
          respect_robots?: boolean
          scoring_batch_size?: number
          scrape_formats?: NonNullable<Json>
          scroll_delay_ms?: number
          scroll_jitter_ms?: number
          scroll_steps?: number
          sources?: NonNullable<Json>
          updated_at?: string
          user_id?: string
          wait_for_ms?: number
        }
        Relationships: []
      }
      ocktavus_chat_link_codes: {
        Row: {
          code: string
          consumed_at: string | null
          created_at: string
          expires_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          consumed_at?: string | null
          created_at?: string
          expires_at: string
          user_id: string
        }
        Update: {
          code?: string
          consumed_at?: string | null
          created_at?: string
          expires_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ocktavus_chat_messages: {
        Row: {
          created_at: string
          id: string
          parts: NonNullable<Json>
          role: string
          thread_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          parts?: NonNullable<Json>
          role: string
          thread_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          parts?: NonNullable<Json>
          role?: string
          thread_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ocktavus_chat_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "ocktavus_chat_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      ocktavus_chat_threads: {
        Row: {
          created_at: string
          id: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ocktavus_gmail_credentials: {
        Row: {
          access_token: string
          created_at: string
          expires_at: string
          google_email: string | null
          refresh_token: string
          scopes: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          created_at?: string
          expires_at: string
          google_email?: string | null
          refresh_token: string
          scopes?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string
          created_at?: string
          expires_at?: string
          google_email?: string | null
          refresh_token?: string
          scopes?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ocktavus_google_chat_links: {
        Row: {
          display_name: string | null
          linked_at: string
          space_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          display_name?: string | null
          linked_at?: string
          space_id: string
          user_id: string
        }
        Update: {
          display_name?: string | null
          linked_at?: string
          space_id?: string
          user_id?: string
        }
        Relationships: []
      }
      ocktavus_google_chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          role: string
          space_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          role: string
          space_id: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          role?: string
          space_id?: string
          user_id?: string
        }
        Relationships: []
      }
      ocktavus_google_tokens: {
        Row: {
          access_token: string
          created_at: string
          expires_at: string
          google_email: string | null
          refresh_token: string | null
          scope: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          created_at?: string
          expires_at: string
          google_email?: string | null
          refresh_token?: string | null
          scope?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string
          created_at?: string
          expires_at?: string
          google_email?: string | null
          refresh_token?: string | null
          scope?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      odoo_connections: {
        Row: {
          api_key: string
          db: string
          last_tested_at: string | null
          modules: NonNullable<Json>
          status: string
          status_message: string | null
          uid: number | null
          updated_at: string | null
          url: string
          user_id: string
          username: string
        }
        ComputedFields: never
        Insert: {
          api_key: string
          db: string
          last_tested_at?: string | null
          modules?: NonNullable<Json>
          status?: string
          status_message?: string | null
          uid?: number | null
          updated_at?: string | null
          url: string
          user_id: string
          username: string
        }
        Update: {
          api_key?: string
          db?: string
          last_tested_at?: string | null
          modules?: NonNullable<Json>
          status?: string
          status_message?: string | null
          uid?: number | null
          updated_at?: string | null
          url?: string
          user_id?: string
          username?: string
        }
        Relationships: []
      }
      organization_audit_logs: {
        Row: {
          action: string
          app: string
          created_at: string
          details: NonNullable<Json>
          entity_id: string | null
          entity_title: string | null
          entity_type: string
          id: string
          organization_id: string
          user_email: string | null
          user_id: string | null
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          app: string
          created_at?: string
          details?: NonNullable<Json>
          entity_id?: string | null
          entity_title?: string | null
          entity_type: string
          id?: string
          organization_id: string
          user_email?: string | null
          user_id?: string | null
          user_name?: string | null
        }
        Update: {
          action?: string
          app?: string
          created_at?: string
          details?: NonNullable<Json>
          entity_id?: string | null
          entity_title?: string | null
          entity_type?: string
          id?: string
          organization_id?: string
          user_email?: string | null
          user_id?: string | null
          user_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "organization_audit_logs_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_invitations: {
        Row: {
          created_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string | null
          organization_id: string
          permissions: NonNullable<Json>
          role: string
          status: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          invited_by?: string | null
          organization_id: string
          permissions?: NonNullable<Json>
          role?: string
          status?: string
          token?: string
        }
        Update: {
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string | null
          organization_id?: string
          permissions?: NonNullable<Json>
          role?: string
          status?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_invitations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_members: {
        Row: {
          created_at: string
          id: string
          organization_id: string
          permissions: NonNullable<Json>
          role: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          organization_id: string
          permissions?: NonNullable<Json>
          role?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          organization_id?: string
          permissions?: NonNullable<Json>
          role?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_members_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          created_at: string
          id: string
          name: string
          owner_user_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name?: string
          owner_user_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          owner_user_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      ow_build_logs: {
        Row: {
          build_duration_ms: number | null
          created_at: string
          detail: string | null
          error_message: string | null
          id: string
          level: string | null
          log_output: string
          message: string | null
          project_id: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          build_duration_ms?: number | null
          created_at?: string
          detail?: string | null
          error_message?: string | null
          id?: string
          level?: string | null
          log_output: string
          message?: string | null
          project_id: string
          status?: string
          user_id: string
        }
        Update: {
          build_duration_ms?: number | null
          created_at?: string
          detail?: string | null
          error_message?: string | null
          id?: string
          level?: string | null
          log_output?: string
          message?: string | null
          project_id?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ow_build_logs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "ow_site_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      ow_site_projects: {
        Row: {
          brief: Json | null
          color_scheme: Json | null
          created_at: string
          custom_domain: string | null
          deployment_status: string
          deployment_url: string | null
          description: string | null
          id: string
          is_published: boolean | null
          name: string
          plan: Json | null
          progress: number | null
          site_config: Json | null
          status: string | null
          style: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brief?: Json | null
          color_scheme?: Json | null
          created_at?: string
          custom_domain?: string | null
          deployment_status?: string
          deployment_url?: string | null
          description?: string | null
          id?: string
          is_published?: boolean | null
          name: string
          plan?: Json | null
          progress?: number | null
          site_config?: Json | null
          status?: string | null
          style?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          brief?: Json | null
          color_scheme?: Json | null
          created_at?: string
          custom_domain?: string | null
          deployment_status?: string
          deployment_url?: string | null
          description?: string | null
          id?: string
          is_published?: boolean | null
          name?: string
          plan?: Json | null
          progress?: number | null
          site_config?: Json | null
          status?: string | null
          style?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      pa_activity_log: {
        Row: {
          action: string
          after: Json | null
          before: Json | null
          created_at: string
          details: Json | null
          entity_id: string | null
          entity_type: string
          id: string
          item_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          after?: Json | null
          before?: Json | null
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_type: string
          id?: string
          item_id?: string | null
          user_id: string
        }
        Update: {
          action?: string
          after?: Json | null
          before?: Json | null
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_type?: string
          id?: string
          item_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      pa_agent_instructions: {
        Row: {
          ai_model: string | null
          break_habits: string | null
          communication_style: string | null
          custom_rules: string | null
          extra: Json | null
          priorities: string | null
          timezone: string | null
          updated_at: string
          user_id: string
          work_style: string | null
          working_hours: Json | null
        }
        ComputedFields: never
        Insert: {
          ai_model?: string | null
          break_habits?: string | null
          communication_style?: string | null
          custom_rules?: string | null
          extra?: Json | null
          priorities?: string | null
          timezone?: string | null
          updated_at?: string
          user_id: string
          work_style?: string | null
          working_hours?: Json | null
        }
        Update: {
          ai_model?: string | null
          break_habits?: string | null
          communication_style?: string | null
          custom_rules?: string | null
          extra?: Json | null
          priorities?: string | null
          timezone?: string | null
          updated_at?: string
          user_id?: string
          work_style?: string | null
          working_hours?: Json | null
        }
        Relationships: []
      }
      pa_ai_conversations: {
        Row: {
          created_at: string
          id: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      pa_ai_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          extra: Json | null
          id: string
          metadata: Json | null
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          extra?: Json | null
          id?: string
          metadata?: Json | null
          role?: string
          user_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          extra?: Json | null
          id?: string
          metadata?: Json | null
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pa_ai_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "pa_ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      pa_google_connections: {
        Row: {
          access_token: string
          calendar_sync_token: string | null
          created_at: string
          email: string | null
          expires_at: string | null
          last_sync_at: string | null
          refresh_token: string | null
          scope: string | null
          tasks_sync_token: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          calendar_sync_token?: string | null
          created_at?: string
          email?: string | null
          expires_at?: string | null
          last_sync_at?: string | null
          refresh_token?: string | null
          scope?: string | null
          tasks_sync_token?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string
          calendar_sync_token?: string | null
          created_at?: string
          email?: string | null
          expires_at?: string | null
          last_sync_at?: string | null
          refresh_token?: string | null
          scope?: string | null
          tasks_sync_token?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      pa_planning_items: {
        Row: {
          all_day: boolean | null
          attendees: string[] | null
          board_column: string | null
          category: string | null
          color: string | null
          completed_at: string | null
          created_at: string
          description: string | null
          due_at: string | null
          due_date: string | null
          duration_min: number | null
          end_at: string | null
          end_time: string | null
          extra: Json | null
          google_calendar_id: string | null
          google_event_id: string | null
          google_synced_at: string | null
          google_task_id: string | null
          google_task_list_id: string | null
          icon: string | null
          id: string
          is_all_day: boolean | null
          is_completed: boolean | null
          item_type: string
          kind: string | null
          location: string | null
          metadata: Json | null
          notes: string | null
          position: number | null
          priority: string | null
          recurrence: string | null
          reminder_minutes: number | null
          source: string
          start_at: string | null
          start_time: string | null
          status: string
          tags: string[] | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          all_day?: boolean | null
          attendees?: string[] | null
          board_column?: string | null
          category?: string | null
          color?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_at?: string | null
          due_date?: string | null
          duration_min?: number | null
          end_at?: string | null
          end_time?: string | null
          extra?: Json | null
          google_calendar_id?: string | null
          google_event_id?: string | null
          google_synced_at?: string | null
          google_task_id?: string | null
          google_task_list_id?: string | null
          icon?: string | null
          id?: string
          is_all_day?: boolean | null
          is_completed?: boolean | null
          item_type: string
          kind?: string | null
          location?: string | null
          metadata?: Json | null
          notes?: string | null
          position?: number | null
          priority?: string | null
          recurrence?: string | null
          reminder_minutes?: number | null
          source?: string
          start_at?: string | null
          start_time?: string | null
          status?: string
          tags?: string[] | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          all_day?: boolean | null
          attendees?: string[] | null
          board_column?: string | null
          category?: string | null
          color?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_at?: string | null
          due_date?: string | null
          duration_min?: number | null
          end_at?: string | null
          end_time?: string | null
          extra?: Json | null
          google_calendar_id?: string | null
          google_event_id?: string | null
          google_synced_at?: string | null
          google_task_id?: string | null
          google_task_list_id?: string | null
          icon?: string | null
          id?: string
          is_all_day?: boolean | null
          is_completed?: boolean | null
          item_type?: string
          kind?: string | null
          location?: string | null
          metadata?: Json | null
          notes?: string | null
          position?: number | null
          priority?: string | null
          recurrence?: string | null
          reminder_minutes?: number | null
          source?: string
          start_at?: string | null
          start_time?: string | null
          status?: string
          tags?: string[] | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      pe_companies: {
        Row: {
          address: string | null
          ai_summary: string | null
          approach_angle: NonNullable<Json>
          city: string | null
          confidence: string | null
          country: string | null
          created_at: string
          custom_fields: NonNullable<Json>
          decision: string | null
          decision_makers: Json | null
          decision_notes: string | null
          description: string | null
          ebitda: number | null
          ebitda_margin: number | null
          email: string | null
          employee_count: number | null
          enriched_at: string | null
          enrichment_data: NonNullable<Json>
          enrichment_status: string
          financial_notes: string | null
          founded_year: string | null
          founding_year: number | null
          growth_rate: number | null
          id: string
          industry: string | null
          key_metrics: NonNullable<Json>
          key_risks: NonNullable<Json>
          legal_info: Json | null
          legal_name: string | null
          linkedin: string | null
          name: string
          notes: string | null
          phone: string | null
          pipeline_status: string | null
          prospect_understanding: string | null
          qualification_notes: string | null
          qualification_status: string | null
          region: string | null
          relevance_score: number | null
          revenue: number | null
          score_breakdown: Json | null
          score_explanation: string | null
          search_id: string | null
          sector: string | null
          signals: Json | null
          size: string | null
          socials: Json | null
          sources: Json | null
          status: string
          strengths: NonNullable<Json>
          subsector: string | null
          thesis_fit_score: number | null
          updated_at: string
          user_id: string
          website: string | null
          why_contact: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          ai_summary?: string | null
          approach_angle?: NonNullable<Json>
          city?: string | null
          confidence?: string | null
          country?: string | null
          created_at?: string
          custom_fields?: NonNullable<Json>
          decision?: string | null
          decision_makers?: Json | null
          decision_notes?: string | null
          description?: string | null
          ebitda?: number | null
          ebitda_margin?: number | null
          email?: string | null
          employee_count?: number | null
          enriched_at?: string | null
          enrichment_data?: NonNullable<Json>
          enrichment_status?: string
          financial_notes?: string | null
          founded_year?: string | null
          founding_year?: number | null
          growth_rate?: number | null
          id?: string
          industry?: string | null
          key_metrics?: NonNullable<Json>
          key_risks?: NonNullable<Json>
          legal_info?: Json | null
          legal_name?: string | null
          linkedin?: string | null
          name: string
          notes?: string | null
          phone?: string | null
          pipeline_status?: string | null
          prospect_understanding?: string | null
          qualification_notes?: string | null
          qualification_status?: string | null
          region?: string | null
          relevance_score?: number | null
          revenue?: number | null
          score_breakdown?: Json | null
          score_explanation?: string | null
          search_id?: string | null
          sector?: string | null
          signals?: Json | null
          size?: string | null
          socials?: Json | null
          sources?: Json | null
          status?: string
          strengths?: NonNullable<Json>
          subsector?: string | null
          thesis_fit_score?: number | null
          updated_at?: string
          user_id: string
          website?: string | null
          why_contact?: string | null
        }
        Update: {
          address?: string | null
          ai_summary?: string | null
          approach_angle?: NonNullable<Json>
          city?: string | null
          confidence?: string | null
          country?: string | null
          created_at?: string
          custom_fields?: NonNullable<Json>
          decision?: string | null
          decision_makers?: Json | null
          decision_notes?: string | null
          description?: string | null
          ebitda?: number | null
          ebitda_margin?: number | null
          email?: string | null
          employee_count?: number | null
          enriched_at?: string | null
          enrichment_data?: NonNullable<Json>
          enrichment_status?: string
          financial_notes?: string | null
          founded_year?: string | null
          founding_year?: number | null
          growth_rate?: number | null
          id?: string
          industry?: string | null
          key_metrics?: NonNullable<Json>
          key_risks?: NonNullable<Json>
          legal_info?: Json | null
          legal_name?: string | null
          linkedin?: string | null
          name?: string
          notes?: string | null
          phone?: string | null
          pipeline_status?: string | null
          prospect_understanding?: string | null
          qualification_notes?: string | null
          qualification_status?: string | null
          region?: string | null
          relevance_score?: number | null
          revenue?: number | null
          score_breakdown?: Json | null
          score_explanation?: string | null
          search_id?: string | null
          sector?: string | null
          signals?: Json | null
          size?: string | null
          socials?: Json | null
          sources?: Json | null
          status?: string
          strengths?: NonNullable<Json>
          subsector?: string | null
          thesis_fit_score?: number | null
          updated_at?: string
          user_id?: string
          website?: string | null
          why_contact?: string | null
        }
        Relationships: []
      }
      pe_decisions: {
        Row: {
          comments: string | null
          company_id: string | null
          conditions: NonNullable<Json>
          created_at: string
          decision: string
          decision_date: string
          id: string
          intent: string | null
          interest_score: number | null
          kind: string | null
          next_review_date: string | null
          payload: Json | null
          prospection_id: string | null
          rationale: string
          stakeholders: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comments?: string | null
          company_id?: string | null
          conditions?: NonNullable<Json>
          created_at?: string
          decision: string
          decision_date: string
          id?: string
          intent?: string | null
          interest_score?: number | null
          kind?: string | null
          next_review_date?: string | null
          payload?: Json | null
          prospection_id?: string | null
          rationale: string
          stakeholders?: NonNullable<Json>
          user_id: string
        }
        Update: {
          comments?: string | null
          company_id?: string | null
          conditions?: NonNullable<Json>
          created_at?: string
          decision?: string
          decision_date?: string
          id?: string
          intent?: string | null
          interest_score?: number | null
          kind?: string | null
          next_review_date?: string | null
          payload?: Json | null
          prospection_id?: string | null
          rationale?: string
          stakeholders?: NonNullable<Json>
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pe_decisions_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "pe_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      pe_messages: {
        Row: {
          analysis: Json | null
          body: string | null
          channel: string
          checks: Json | null
          company_id: string | null
          content: string
          created_at: string
          direction: string
          gmail_id: string | null
          gmail_message_id: string | null
          gmail_thread_id: string | null
          id: string
          is_automated: boolean
          prospection_id: string | null
          received_at: string | null
          recipient: string | null
          sender: string | null
          sent_at: string | null
          snippet: string | null
          subject: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analysis?: Json | null
          body?: string | null
          channel: string
          checks?: Json | null
          company_id?: string | null
          content: string
          created_at?: string
          direction: string
          gmail_id?: string | null
          gmail_message_id?: string | null
          gmail_thread_id?: string | null
          id?: string
          is_automated?: boolean
          prospection_id?: string | null
          received_at?: string | null
          recipient?: string | null
          sender?: string | null
          sent_at?: string | null
          snippet?: string | null
          subject?: string | null
          user_id: string
        }
        Update: {
          analysis?: Json | null
          body?: string | null
          channel?: string
          checks?: Json | null
          company_id?: string | null
          content?: string
          created_at?: string
          direction?: string
          gmail_id?: string | null
          gmail_message_id?: string | null
          gmail_thread_id?: string | null
          id?: string
          is_automated?: boolean
          prospection_id?: string | null
          received_at?: string | null
          recipient?: string | null
          sender?: string | null
          sent_at?: string | null
          snippet?: string | null
          subject?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pe_messages_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "pe_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      pe_prospections: {
        Row: {
          channel: string
          company_id: string | null
          contact_email: string | null
          created_at: string
          email_body: string | null
          email_subject: string | null
          error: string | null
          follow_up_count: number
          follow_up_dates: NonNullable<Json>
          gmail_thread_id: string | null
          id: string
          interest_score: number | null
          last_gmail_history_id: string | null
          last_intent: string | null
          last_message_at: string | null
          linkedin_message: string | null
          max_follow_ups: number | null
          meeting_date: string | null
          meeting_notes: string | null
          memory: Json | null
          next_action_date: string | null
          next_check_at: string | null
          notes: string | null
          pipeline_status: string | null
          recipient_email: string | null
          recipient_name: string | null
          recipient_role: string | null
          response_summary: string | null
          sent_at: string | null
          state: string | null
          status: string
          stop_reason: string | null
          strategy: string | null
          subject: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          channel: string
          company_id?: string | null
          contact_email?: string | null
          created_at?: string
          email_body?: string | null
          email_subject?: string | null
          error?: string | null
          follow_up_count?: number
          follow_up_dates?: NonNullable<Json>
          gmail_thread_id?: string | null
          id?: string
          interest_score?: number | null
          last_gmail_history_id?: string | null
          last_intent?: string | null
          last_message_at?: string | null
          linkedin_message?: string | null
          max_follow_ups?: number | null
          meeting_date?: string | null
          meeting_notes?: string | null
          memory?: Json | null
          next_action_date?: string | null
          next_check_at?: string | null
          notes?: string | null
          pipeline_status?: string | null
          recipient_email?: string | null
          recipient_name?: string | null
          recipient_role?: string | null
          response_summary?: string | null
          sent_at?: string | null
          state?: string | null
          status: string
          stop_reason?: string | null
          strategy?: string | null
          subject?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          channel?: string
          company_id?: string | null
          contact_email?: string | null
          created_at?: string
          email_body?: string | null
          email_subject?: string | null
          error?: string | null
          follow_up_count?: number
          follow_up_dates?: NonNullable<Json>
          gmail_thread_id?: string | null
          id?: string
          interest_score?: number | null
          last_gmail_history_id?: string | null
          last_intent?: string | null
          last_message_at?: string | null
          linkedin_message?: string | null
          max_follow_ups?: number | null
          meeting_date?: string | null
          meeting_notes?: string | null
          memory?: Json | null
          next_action_date?: string | null
          next_check_at?: string | null
          notes?: string | null
          pipeline_status?: string | null
          recipient_email?: string | null
          recipient_name?: string | null
          recipient_role?: string | null
          response_summary?: string | null
          sent_at?: string | null
          state?: string | null
          status?: string
          stop_reason?: string | null
          strategy?: string | null
          subject?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pe_prospections_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "pe_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      pe_searches: {
        Row: {
          companies_found: number
          created_at: string
          criteria: NonNullable<Json>
          error: string | null
          error_message: string | null
          execution_time_ms: number | null
          id: string
          industry: string | null
          location: string | null
          name: string
          normalized_queries: Json | null
          progress: number | null
          quantity: number | null
          raw_query: string | null
          results: NonNullable<Json>
          status: string
          structured: Json | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          companies_found?: number
          created_at?: string
          criteria?: NonNullable<Json>
          error?: string | null
          error_message?: string | null
          execution_time_ms?: number | null
          id?: string
          industry?: string | null
          location?: string | null
          name: string
          normalized_queries?: Json | null
          progress?: number | null
          quantity?: number | null
          raw_query?: string | null
          results?: NonNullable<Json>
          status: string
          structured?: Json | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          companies_found?: number
          created_at?: string
          criteria?: NonNullable<Json>
          error?: string | null
          error_message?: string | null
          execution_time_ms?: number | null
          id?: string
          industry?: string | null
          location?: string | null
          name?: string
          normalized_queries?: Json | null
          progress?: number | null
          quantity?: number | null
          raw_query?: string | null
          results?: NonNullable<Json>
          status?: string
          structured?: Json | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      pe_settings: {
        Row: {
          agent_name: string
          auto_reply: boolean
          calendar_link: string | null
          check_interval_minutes: number
          company_name: string | null
          created_at: string
          cta_type: string
          email_length: string
          follow_up_delay_hours: number
          forbidden_claims: string | null
          language: string
          max_follow_ups: number
          meeting_slots: string | null
          model_analysis: string
          model_research: string
          model_writing: string
          offer_description: string | null
          playbook: NonNullable<Json>
          require_validation: boolean
          sender_name: string | null
          sender_role: string | null
          signature: string | null
          target_persona: string | null
          tone: string
          updated_at: string
          user_id: string
          value_proposition: string | null
        }
        ComputedFields: never
        Insert: {
          agent_name: string
          auto_reply?: boolean
          calendar_link?: string | null
          check_interval_minutes?: number
          company_name?: string | null
          created_at?: string
          cta_type: string
          email_length: string
          follow_up_delay_hours?: number
          forbidden_claims?: string | null
          language: string
          max_follow_ups?: number
          meeting_slots?: string | null
          model_analysis: string
          model_research: string
          model_writing: string
          offer_description?: string | null
          playbook?: NonNullable<Json>
          require_validation?: boolean
          sender_name?: string | null
          sender_role?: string | null
          signature?: string | null
          target_persona?: string | null
          tone: string
          updated_at?: string
          user_id: string
          value_proposition?: string | null
        }
        Update: {
          agent_name?: string
          auto_reply?: boolean
          calendar_link?: string | null
          check_interval_minutes?: number
          company_name?: string | null
          created_at?: string
          cta_type?: string
          email_length?: string
          follow_up_delay_hours?: number
          forbidden_claims?: string | null
          language?: string
          max_follow_ups?: number
          meeting_slots?: string | null
          model_analysis?: string
          model_research?: string
          model_writing?: string
          offer_description?: string | null
          playbook?: NonNullable<Json>
          require_validation?: boolean
          sender_name?: string | null
          sender_role?: string | null
          signature?: string | null
          target_persona?: string | null
          tone?: string
          updated_at?: string
          user_id?: string
          value_proposition?: string | null
        }
        Relationships: []
      }
      pls_chat_messages: {
        Row: {
          content: string
          created_at: string
          highlights: NonNullable<Json>
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          highlights?: NonNullable<Json>
          id?: string
          role?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          highlights?: NonNullable<Json>
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      pls_kpi_snapshots: {
        Row: {
          created_at: string
          data: NonNullable<Json>
          id: string
          source: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          source: string
          user_id: string
        }
        Update: {
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          source?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          ai_model: string
          avatar_url: string | null
          background_opacity: number | null
          background_url: string | null
          company_name: string | null
          created_at: string
          display_name: string | null
          email: string | null
          full_name: string | null
          id: string
          sender_email: string | null
          sender_name: string | null
          studio_name: string | null
          timezone: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          ai_model?: string
          avatar_url?: string | null
          background_opacity?: number | null
          background_url?: string | null
          company_name?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          sender_email?: string | null
          sender_name?: string | null
          studio_name?: string | null
          timezone?: string
          updated_at?: string | null
        }
        Update: {
          ai_model?: string
          avatar_url?: string | null
          background_opacity?: number | null
          background_url?: string | null
          company_name?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          sender_email?: string | null
          sender_name?: string | null
          studio_name?: string | null
          timezone?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      psc_action_plans: {
        Row: {
          active: boolean
          created_at: string
          description: string
          id: string
          is_default: boolean
          name: string
          steps: NonNullable<Json>
          trigger: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          description: string
          id?: string
          is_default?: boolean
          name: string
          steps?: NonNullable<Json>
          trigger: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string
          id?: string
          is_default?: boolean
          name?: string
          steps?: NonNullable<Json>
          trigger?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      psc_agent_config: {
        Row: {
          agent_name: string
          aggressiveness: number
          auto_confirm_meetings: boolean
          autonomous_replies: boolean
          calendar_id: string
          followup_delay_hours: number
          goals: string
          greeting: string | null
          guardrails: string
          language: string
          max_followups: number
          max_total_touches: number
          meeting_duration_min: number
          mood_rules: string | null
          never_give_up: boolean
          paused: boolean
          persistence_rules: string | null
          sender_name: string
          sender_role: string
          signature: string
          system_prompt: string | null
          timezone: string
          tone: string
          updated_at: string | null
          user_id: string
          working_hours_end: string
          working_hours_start: string
        }
        ComputedFields: never
        Insert: {
          agent_name: string
          aggressiveness?: number
          auto_confirm_meetings?: boolean
          autonomous_replies?: boolean
          calendar_id: string
          followup_delay_hours?: number
          goals: string
          greeting?: string | null
          guardrails: string
          language: string
          max_followups?: number
          max_total_touches?: number
          meeting_duration_min?: number
          mood_rules?: string | null
          never_give_up?: boolean
          paused?: boolean
          persistence_rules?: string | null
          sender_name: string
          sender_role: string
          signature: string
          system_prompt?: string | null
          timezone: string
          tone: string
          updated_at?: string | null
          user_id: string
          working_hours_end: string
          working_hours_start: string
        }
        Update: {
          agent_name?: string
          aggressiveness?: number
          auto_confirm_meetings?: boolean
          autonomous_replies?: boolean
          calendar_id?: string
          followup_delay_hours?: number
          goals?: string
          greeting?: string | null
          guardrails?: string
          language?: string
          max_followups?: number
          max_total_touches?: number
          meeting_duration_min?: number
          mood_rules?: string | null
          never_give_up?: boolean
          paused?: boolean
          persistence_rules?: string | null
          sender_name?: string
          sender_role?: string
          signature?: string
          system_prompt?: string | null
          timezone?: string
          tone?: string
          updated_at?: string | null
          user_id?: string
          working_hours_end?: string
          working_hours_start?: string
        }
        Relationships: []
      }
      psc_agent_memory: {
        Row: {
          context: string
          created_at: string
          id: string
          kind: string
          outcome: string
          prospect_id: string | null
          technique: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          context: string
          created_at?: string
          id?: string
          kind: string
          outcome: string
          prospect_id?: string | null
          technique: string
          user_id: string
        }
        Update: {
          context?: string
          created_at?: string
          id?: string
          kind?: string
          outcome?: string
          prospect_id?: string | null
          technique?: string
          user_id?: string
        }
        Relationships: []
      }
      psc_agent_runs: {
        Row: {
          attempts: number | null
          created_at: string
          detail: string | null
          duration_ms: number | null
          error_step: string | null
          id: string
          io: Json | null
          kind: Database["public"]["Enums"]["psc_agent_run_kind"]
          prospect_id: string | null
          skip_reason: string | null
          status: Database["public"]["Enums"]["psc_agent_run_status"]
          tool: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number | null
          created_at?: string
          detail?: string | null
          duration_ms?: number | null
          error_step?: string | null
          id?: string
          io?: Json | null
          kind: Database["public"]["Enums"]["psc_agent_run_kind"]
          prospect_id?: string | null
          skip_reason?: string | null
          status: Database["public"]["Enums"]["psc_agent_run_status"]
          tool?: string | null
          user_id: string
        }
        Update: {
          attempts?: number | null
          created_at?: string
          detail?: string | null
          duration_ms?: number | null
          error_step?: string | null
          id?: string
          io?: Json | null
          kind?: Database["public"]["Enums"]["psc_agent_run_kind"]
          prospect_id?: string | null
          skip_reason?: string | null
          status?: Database["public"]["Enums"]["psc_agent_run_status"]
          tool?: string | null
          user_id?: string
        }
        Relationships: []
      }
      psc_agent_skills: {
        Row: {
          active: boolean
          category: string
          content: string
          created_at: string
          id: string
          priority: number
          tags: string[]
          title: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category: string
          content: string
          created_at?: string
          id?: string
          priority?: number
          tags?: string[]
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          active?: boolean
          category?: string
          content?: string
          created_at?: string
          id?: string
          priority?: number
          tags?: string[]
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      psc_agent_tools: {
        Row: {
          config: NonNullable<Json>
          created_at: string
          description: string | null
          enabled: boolean
          id: string
          kind: string
          name: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          config?: NonNullable<Json>
          created_at?: string
          description?: string | null
          enabled?: boolean
          id?: string
          kind: string
          name: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          config?: NonNullable<Json>
          created_at?: string
          description?: string | null
          enabled?: boolean
          id?: string
          kind?: string
          name?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      psc_auto_skills: {
        Row: {
          created_at: string
          id: string
          last_used_at: string | null
          loss_count: number
          score: number
          summary: string
          tactic: string
          updated_at: string | null
          user_id: string
          win_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_used_at?: string | null
          loss_count?: number
          score?: number
          summary: string
          tactic: string
          updated_at?: string | null
          user_id: string
          win_count?: number
        }
        Update: {
          created_at?: string
          id?: string
          last_used_at?: string | null
          loss_count?: number
          score?: number
          summary?: string
          tactic?: string
          updated_at?: string | null
          user_id?: string
          win_count?: number
        }
        Relationships: []
      }
      psc_conversations: {
        Row: {
          created_at: string
          gmail_thread_id: string | null
          id: string
          last_history_id: string | null
          last_message_at: string | null
          prospect_id: string
          subject: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gmail_thread_id?: string | null
          id?: string
          last_history_id?: string | null
          last_message_at?: string | null
          prospect_id: string
          subject?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          gmail_thread_id?: string | null
          id?: string
          last_history_id?: string | null
          last_message_at?: string | null
          prospect_id?: string
          subject?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      psc_cron_config: {
        Row: {
          created_at: string
          followups_enabled: boolean
          followups_interval_minutes: number
          fully_autonomous: boolean
          last_followups_at: string | null
          last_replies_at: string | null
          last_scan_at: string | null
          replies_enabled: boolean
          replies_interval_minutes: number
          scan_enabled: boolean
          scan_interval_minutes: number
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          followups_enabled?: boolean
          followups_interval_minutes?: number
          fully_autonomous?: boolean
          last_followups_at?: string | null
          last_replies_at?: string | null
          last_scan_at?: string | null
          replies_enabled?: boolean
          replies_interval_minutes?: number
          scan_enabled?: boolean
          scan_interval_minutes?: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          followups_enabled?: boolean
          followups_interval_minutes?: number
          fully_autonomous?: boolean
          last_followups_at?: string | null
          last_replies_at?: string | null
          last_scan_at?: string | null
          replies_enabled?: boolean
          replies_interval_minutes?: number
          scan_enabled?: boolean
          scan_interval_minutes?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      psc_google_connections: {
        Row: {
          connected_at: string | null
          encrypted_refresh_token: string
          encryption_iv: string
          google_email: string
          scopes: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          connected_at?: string | null
          encrypted_refresh_token: string
          encryption_iv: string
          google_email: string
          scopes: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          connected_at?: string | null
          encrypted_refresh_token?: string
          encryption_iv?: string
          google_email?: string
          scopes?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      psc_knowledge_base: {
        Row: {
          case_studies: string
          company_description: string
          faq: string
          meeting_proposal: string
          objections_handling: string
          pricing_notes: string
          services: string
          target_clients: string
          updated_at: string | null
          user_id: string
          value_proposition: string
          values: string
        }
        ComputedFields: never
        Insert: {
          case_studies: string
          company_description: string
          faq: string
          meeting_proposal: string
          objections_handling: string
          pricing_notes: string
          services: string
          target_clients: string
          updated_at?: string | null
          user_id: string
          value_proposition: string
          values: string
        }
        Update: {
          case_studies?: string
          company_description?: string
          faq?: string
          meeting_proposal?: string
          objections_handling?: string
          pricing_notes?: string
          services?: string
          target_clients?: string
          updated_at?: string | null
          user_id?: string
          value_proposition?: string
          values?: string
        }
        Relationships: []
      }
      psc_kpi_events: {
        Row: {
          created_at: string
          event: string
          id: string
          payload: NonNullable<Json>
          prospect_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event: string
          id?: string
          payload?: NonNullable<Json>
          prospect_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          event?: string
          id?: string
          payload?: NonNullable<Json>
          prospect_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      psc_messages: {
        Row: {
          body: string
          conversation_id: string
          created_at: string
          gmail_message_id: string | null
          id: string
          role: Database["public"]["Enums"]["psc_message_role"]
          sent_at: string | null
          subject: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          conversation_id: string
          created_at?: string
          gmail_message_id?: string | null
          id?: string
          role: Database["public"]["Enums"]["psc_message_role"]
          sent_at?: string | null
          subject?: string | null
          user_id: string
        }
        Update: {
          body?: string
          conversation_id?: string
          created_at?: string
          gmail_message_id?: string | null
          id?: string
          role?: Database["public"]["Enums"]["psc_message_role"]
          sent_at?: string | null
          subject?: string | null
          user_id?: string
        }
        Relationships: []
      }
      psc_prospect_state: {
        Row: {
          active_plan_id: string | null
          meeting_iso: string | null
          mood: string
          notes: string
          plan_step: number
          prospect_id: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active_plan_id?: string | null
          meeting_iso?: string | null
          mood: string
          notes: string
          plan_step?: number
          prospect_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          active_plan_id?: string | null
          meeting_iso?: string | null
          mood?: string
          notes?: string
          plan_step?: number
          prospect_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "psc_prospect_state_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: true
            referencedRelation: "psc_prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      psc_prospects: {
        Row: {
          company: string | null
          context: string | null
          created_at: string
          email: string
          followups_sent: number
          full_name: string | null
          id: string
          last_action_at: string | null
          next_action_at: string | null
          source_id: string | null
          status: Database["public"]["Enums"]["psc_prospect_status"]
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          context?: string | null
          created_at?: string
          email: string
          followups_sent?: number
          full_name?: string | null
          id?: string
          last_action_at?: string | null
          next_action_at?: string | null
          source_id?: string | null
          status: Database["public"]["Enums"]["psc_prospect_status"]
          updated_at?: string | null
          user_id: string
        }
        Update: {
          company?: string | null
          context?: string | null
          created_at?: string
          email?: string
          followups_sent?: number
          full_name?: string | null
          id?: string
          last_action_at?: string | null
          next_action_at?: string | null
          source_id?: string | null
          status?: Database["public"]["Enums"]["psc_prospect_status"]
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      psc_sheet_sources: {
        Row: {
          company_column: string | null
          context_column: string | null
          created_at: string
          display_name: string | null
          email_column: string
          id: string
          is_active: boolean
          last_row_seen: number
          name_column: string | null
          sheet_name: string
          spreadsheet_id: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company_column?: string | null
          context_column?: string | null
          created_at?: string
          display_name?: string | null
          email_column: string
          id?: string
          is_active?: boolean
          last_row_seen?: number
          name_column?: string | null
          sheet_name: string
          spreadsheet_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          company_column?: string | null
          context_column?: string | null
          created_at?: string
          display_name?: string | null
          email_column?: string
          id?: string
          is_active?: boolean
          last_row_seen?: number
          name_column?: string | null
          sheet_name?: string
          spreadsheet_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      psc_tick_logs: {
        Row: {
          created_at: string
          duration_ms: number | null
          error: string | null
          id: string
          result: Json | null
          scope: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_ms?: number | null
          error?: string | null
          id?: string
          result?: Json | null
          scope: string
          status: string
          user_id: string
        }
        Update: {
          created_at?: string
          duration_ms?: number | null
          error?: string | null
          id?: string
          result?: Json | null
          scope?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      pst_agents: {
        Row: {
          assistant_name: string
          callback_enabled: boolean
          callback_hours: string | null
          company: string
          created_at: string
          id: string
          instructions: string | null
          is_active: boolean
          name: string | null
          owner_id: string | null
          prompt_instructions: string
          sav_enabled: boolean | null
          ticket_model: string | null
          updated_at: string
          user_id: string
          voice_name: string
          welcome_message: string
        }
        ComputedFields: never
        Insert: {
          assistant_name: string
          callback_enabled?: boolean
          callback_hours?: string | null
          company: string
          created_at?: string
          id?: string
          instructions?: string | null
          is_active?: boolean
          name?: string | null
          owner_id?: string | null
          prompt_instructions: string
          sav_enabled?: boolean | null
          ticket_model?: string | null
          updated_at?: string
          user_id: string
          voice_name?: string
          welcome_message: string
        }
        Update: {
          assistant_name?: string
          callback_enabled?: boolean
          callback_hours?: string | null
          company?: string
          created_at?: string
          id?: string
          instructions?: string | null
          is_active?: boolean
          name?: string | null
          owner_id?: string | null
          prompt_instructions?: string
          sav_enabled?: boolean | null
          ticket_model?: string | null
          updated_at?: string
          user_id?: string
          voice_name?: string
          welcome_message?: string
        }
        Relationships: []
      }
      pst_calls: {
        Row: {
          actions: NonNullable<Json>
          agent_id: string
          ai_summary: string | null
          created_at: string
          customer_name: string | null
          duration: number
          id: string
          outcome: string | null
          owner_id: string | null
          partner_id: string | null
          prospect_name: string | null
          prospect_phone: string | null
          transcript: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actions?: NonNullable<Json>
          agent_id: string
          ai_summary?: string | null
          created_at?: string
          customer_name?: string | null
          duration?: number
          id?: string
          outcome?: string | null
          owner_id?: string | null
          partner_id?: string | null
          prospect_name?: string | null
          prospect_phone?: string | null
          transcript?: NonNullable<Json>
          user_id: string
        }
        Update: {
          actions?: NonNullable<Json>
          agent_id?: string
          ai_summary?: string | null
          created_at?: string
          customer_name?: string | null
          duration?: number
          id?: string
          outcome?: string | null
          owner_id?: string | null
          partner_id?: string | null
          prospect_name?: string | null
          prospect_phone?: string | null
          transcript?: NonNullable<Json>
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pst_calls_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "pst_agents"
            referencedColumns: ["id"]
          },
        ]
      }
      pw_projects: {
        Row: {
          brief: string | null
          created_at: string | null
          design: Json | null
          id: string
          name: string
          page_html: string | null
          page_x: number | null
          page_y: number | null
          sections_order: string[] | null
          status: string
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          brief?: string | null
          created_at?: string | null
          design?: Json | null
          id?: string
          name: string
          page_html?: string | null
          page_x?: number | null
          page_y?: number | null
          sections_order?: string[] | null
          status?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          brief?: string | null
          created_at?: string | null
          design?: Json | null
          id?: string
          name?: string
          page_html?: string | null
          page_x?: number | null
          page_y?: number | null
          sections_order?: string[] | null
          status?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      pw_sections: {
        Row: {
          annotations: Json | null
          config: Json | null
          created_at: string | null
          description: string | null
          html: string | null
          id: string
          in_page: boolean | null
          is_collapsed: boolean
          page_order: number | null
          project_id: string
          raw_response: string | null
          sort_order: number
          status: string
          title: string | null
          type: string
          updated_at: string | null
          user_id: string | null
          x: number | null
          y: number | null
        }
        ComputedFields: never
        Insert: {
          annotations?: Json | null
          config?: Json | null
          created_at?: string | null
          description?: string | null
          html?: string | null
          id?: string
          in_page?: boolean | null
          is_collapsed?: boolean
          page_order?: number | null
          project_id: string
          raw_response?: string | null
          sort_order?: number
          status?: string
          title?: string | null
          type: string
          updated_at?: string | null
          user_id?: string | null
          x?: number | null
          y?: number | null
        }
        Update: {
          annotations?: Json | null
          config?: Json | null
          created_at?: string | null
          description?: string | null
          html?: string | null
          id?: string
          in_page?: boolean | null
          is_collapsed?: boolean
          page_order?: number | null
          project_id?: string
          raw_response?: string | null
          sort_order?: number
          status?: string
          title?: string | null
          type?: string
          updated_at?: string | null
          user_id?: string | null
          x?: number | null
          y?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "pw_sections_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "pw_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      qf_queue_entries: {
        Row: {
          created_at: string
          email: string | null
          full_name: string
          id: string
          phone: string
          queue_id: string
          reason: string | null
          served_at: string | null
          sort_order: number
          status: string
          ticket_number: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          full_name: string
          id?: string
          phone: string
          queue_id: string
          reason?: string | null
          served_at?: string | null
          sort_order?: number
          status?: string
          ticket_number: number
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          phone?: string
          queue_id?: string
          reason?: string | null
          served_at?: string | null
          sort_order?: number
          status?: string
          ticket_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "qf_queue_entries_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "qf_queues"
            referencedColumns: ["id"]
          },
        ]
      }
      qf_queues: {
        Row: {
          business_name: string
          created_at: string
          id: string
          is_active: boolean
          name: string
          owner_id: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          business_name: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          owner_id: string
          slug: string
        }
        Update: {
          business_name?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          owner_id?: string
          slug?: string
        }
        Relationships: []
      }
      sa_contacts: {
        Row: {
          address: string | null
          city: string | null
          company: string | null
          contact_name: string | null
          country: string | null
          created_at: string | null
          email: string | null
          id: string
          kind: Database["public"]["Enums"]["sa_contact_kind"] | null
          notes: string | null
          organization_id: string | null
          payment_terms: string | null
          phone: string | null
          siret: string | null
          updated_at: string | null
          user_id: string | null
          vat_number: string | null
          zip: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          company?: string | null
          contact_name?: string | null
          country?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["sa_contact_kind"] | null
          notes?: string | null
          organization_id?: string | null
          payment_terms?: string | null
          phone?: string | null
          siret?: string | null
          updated_at?: string | null
          user_id?: string | null
          vat_number?: string | null
          zip?: string | null
        }
        Update: {
          address?: string | null
          city?: string | null
          company?: string | null
          contact_name?: string | null
          country?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["sa_contact_kind"] | null
          notes?: string | null
          organization_id?: string | null
          payment_terms?: string | null
          phone?: string | null
          siret?: string | null
          updated_at?: string | null
          user_id?: string | null
          vat_number?: string | null
          zip?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sa_contacts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      sa_documents: {
        Row: {
          accounting_entry_id: string | null
          attachment_name: string | null
          attachment_path: string | null
          bap_approved_at: string | null
          bap_approved_by: string | null
          contact: Json | null
          contact_id: string | null
          created_at: string | null
          currency: string | null
          delivery_address: string | null
          delivery_date: string | null
          discount_percent: number | null
          due_date: string | null
          history: Json | null
          id: string
          is_locked: boolean | null
          issue_date: string | null
          items: Json | null
          matching_notes: string | null
          matching_status: string | null
          notes: string | null
          number: string
          organization_id: string | null
          payment_terms: string | null
          reception_ok: boolean | null
          reception_remarks: string | null
          root_id: string | null
          shipping: number | null
          signature_data_url: string | null
          signed_at: string | null
          signer_name: string | null
          source_id: string | null
          status: Database["public"]["Enums"]["sa_doc_status"] | null
          supplier_reference: string | null
          title: string | null
          total_ht: number | null
          total_ttc: number | null
          total_vat: number | null
          type: Database["public"]["Enums"]["sa_doc_type"]
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          accounting_entry_id?: string | null
          attachment_name?: string | null
          attachment_path?: string | null
          bap_approved_at?: string | null
          bap_approved_by?: string | null
          contact?: Json | null
          contact_id?: string | null
          created_at?: string | null
          currency?: string | null
          delivery_address?: string | null
          delivery_date?: string | null
          discount_percent?: number | null
          due_date?: string | null
          history?: Json | null
          id?: string
          is_locked?: boolean | null
          issue_date?: string | null
          items?: Json | null
          matching_notes?: string | null
          matching_status?: string | null
          notes?: string | null
          number: string
          organization_id?: string | null
          payment_terms?: string | null
          reception_ok?: boolean | null
          reception_remarks?: string | null
          root_id?: string | null
          shipping?: number | null
          signature_data_url?: string | null
          signed_at?: string | null
          signer_name?: string | null
          source_id?: string | null
          status?: Database["public"]["Enums"]["sa_doc_status"] | null
          supplier_reference?: string | null
          title?: string | null
          total_ht?: number | null
          total_ttc?: number | null
          total_vat?: number | null
          type: Database["public"]["Enums"]["sa_doc_type"]
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          accounting_entry_id?: string | null
          attachment_name?: string | null
          attachment_path?: string | null
          bap_approved_at?: string | null
          bap_approved_by?: string | null
          contact?: Json | null
          contact_id?: string | null
          created_at?: string | null
          currency?: string | null
          delivery_address?: string | null
          delivery_date?: string | null
          discount_percent?: number | null
          due_date?: string | null
          history?: Json | null
          id?: string
          is_locked?: boolean | null
          issue_date?: string | null
          items?: Json | null
          matching_notes?: string | null
          matching_status?: string | null
          notes?: string | null
          number?: string
          organization_id?: string | null
          payment_terms?: string | null
          reception_ok?: boolean | null
          reception_remarks?: string | null
          root_id?: string | null
          shipping?: number | null
          signature_data_url?: string | null
          signed_at?: string | null
          signer_name?: string | null
          source_id?: string | null
          status?: Database["public"]["Enums"]["sa_doc_status"] | null
          supplier_reference?: string | null
          title?: string | null
          total_ht?: number | null
          total_ttc?: number | null
          total_vat?: number | null
          type?: Database["public"]["Enums"]["sa_doc_type"]
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sa_documents_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "sa_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sa_documents_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sa_documents_root_id_fkey"
            columns: ["root_id"]
            isOneToOne: false
            referencedRelation: "sa_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sa_documents_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "sa_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      sa_payments: {
        Row: {
          amount: number
          created_at: string | null
          document_id: string
          id: string
          organization_id: string | null
          payment_date: string | null
          payment_method: string | null
          reference: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string | null
          document_id: string
          id?: string
          organization_id?: string | null
          payment_date?: string | null
          payment_method?: string | null
          reference?: string | null
          user_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string | null
          document_id?: string
          id?: string
          organization_id?: string | null
          payment_date?: string | null
          payment_method?: string | null
          reference?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sa_payments_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "sa_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sa_payments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      sa_products: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          kind: Database["public"]["Enums"]["sa_product_kind"] | null
          name: string
          organization_id: string | null
          reference: string | null
          unit: string | null
          unit_price: number | null
          updated_at: string | null
          user_id: string | null
          vat_rate: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["sa_product_kind"] | null
          name: string
          organization_id?: string | null
          reference?: string | null
          unit?: string | null
          unit_price?: number | null
          updated_at?: string | null
          user_id?: string | null
          vat_rate?: number | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["sa_product_kind"] | null
          name?: string
          organization_id?: string | null
          reference?: string | null
          unit?: string | null
          unit_price?: number | null
          updated_at?: string | null
          user_id?: string | null
          vat_rate?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "sa_products_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      sa_settings: {
        Row: {
          accent_color: string | null
          address: string | null
          capital: string | null
          city: string | null
          company_name: string | null
          country: string | null
          created_at: string | null
          credit_note_prefix: string | null
          currency: string | null
          default_payment_terms: string | null
          delivery_footer: string | null
          delivery_prefix: string | null
          early_payment_discount: string | null
          email: string | null
          iban: string | null
          invoice_footer: string | null
          invoice_prefix: string | null
          late_penalty_rate: string | null
          legal_form: string | null
          legal_mentions: string | null
          logo_data_url: string | null
          order_footer: string | null
          order_prefix: string | null
          organization_id: string | null
          phone: string | null
          primary_color: string | null
          quote_footer: string | null
          quote_prefix: string | null
          rcs_city: string | null
          recovery_fee_mention: boolean | null
          siret: string | null
          updated_at: string | null
          user_id: string
          vat_exemption_mention: string | null
          vat_number: string | null
          website: string | null
          zip: string | null
        }
        ComputedFields: never
        Insert: {
          accent_color?: string | null
          address?: string | null
          capital?: string | null
          city?: string | null
          company_name?: string | null
          country?: string | null
          created_at?: string | null
          credit_note_prefix?: string | null
          currency?: string | null
          default_payment_terms?: string | null
          delivery_footer?: string | null
          delivery_prefix?: string | null
          early_payment_discount?: string | null
          email?: string | null
          iban?: string | null
          invoice_footer?: string | null
          invoice_prefix?: string | null
          late_penalty_rate?: string | null
          legal_form?: string | null
          legal_mentions?: string | null
          logo_data_url?: string | null
          order_footer?: string | null
          order_prefix?: string | null
          organization_id?: string | null
          phone?: string | null
          primary_color?: string | null
          quote_footer?: string | null
          quote_prefix?: string | null
          rcs_city?: string | null
          recovery_fee_mention?: boolean | null
          siret?: string | null
          updated_at?: string | null
          user_id: string
          vat_exemption_mention?: string | null
          vat_number?: string | null
          website?: string | null
          zip?: string | null
        }
        Update: {
          accent_color?: string | null
          address?: string | null
          capital?: string | null
          city?: string | null
          company_name?: string | null
          country?: string | null
          created_at?: string | null
          credit_note_prefix?: string | null
          currency?: string | null
          default_payment_terms?: string | null
          delivery_footer?: string | null
          delivery_prefix?: string | null
          early_payment_discount?: string | null
          email?: string | null
          iban?: string | null
          invoice_footer?: string | null
          invoice_prefix?: string | null
          late_penalty_rate?: string | null
          legal_form?: string | null
          legal_mentions?: string | null
          logo_data_url?: string | null
          order_footer?: string | null
          order_prefix?: string | null
          organization_id?: string | null
          phone?: string | null
          primary_color?: string | null
          quote_footer?: string | null
          quote_prefix?: string | null
          rcs_city?: string | null
          recovery_fee_mention?: boolean | null
          siret?: string | null
          updated_at?: string | null
          user_id?: string
          vat_exemption_mention?: string | null
          vat_number?: string | null
          website?: string | null
          zip?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sa_settings_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      sendy_email_threads: {
        Row: {
          body: string | null
          created_at: string
          direction: string | null
          from_email: string | null
          gmail_message_id: string | null
          gmail_thread_id: string | null
          id: string
          opportunity_id: string
          provider: string | null
          provider_message_id: string | null
          received_at: string | null
          snippet: string | null
          status: string | null
          subject: string | null
          to_email: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          direction?: string | null
          from_email?: string | null
          gmail_message_id?: string | null
          gmail_thread_id?: string | null
          id?: string
          opportunity_id: string
          provider?: string | null
          provider_message_id?: string | null
          received_at?: string | null
          snippet?: string | null
          status?: string | null
          subject?: string | null
          to_email?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          direction?: string | null
          from_email?: string | null
          gmail_message_id?: string | null
          gmail_thread_id?: string | null
          id?: string
          opportunity_id?: string
          provider?: string | null
          provider_message_id?: string | null
          received_at?: string | null
          snippet?: string | null
          status?: string | null
          subject?: string | null
          to_email?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      sendy_mail_attachments: {
        Row: {
          content_type: string | null
          created_at: string
          filename: string
          id: string
          message_id: string
          size_bytes: number | null
          storage_path: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content_type?: string | null
          created_at?: string
          filename: string
          id?: string
          message_id: string
          size_bytes?: number | null
          storage_path: string
          user_id: string
        }
        Update: {
          content_type?: string | null
          created_at?: string
          filename?: string
          id?: string
          message_id?: string
          size_bytes?: number | null
          storage_path?: string
          user_id?: string
        }
        Relationships: []
      }
      sendy_mail_messages: {
        Row: {
          app_source: string | null
          body_html: string | null
          body_text: string | null
          cc_addresses: string | null
          created_at: string
          document_id: string | null
          document_number: string | null
          folder: string | null
          from_address: string
          from_name: string | null
          id: string
          is_priority: boolean | null
          is_read: boolean | null
          is_starred: boolean | null
          provider_message_id: string | null
          raw_mime: string | null
          subject: string
          to_addresses: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          app_source?: string | null
          body_html?: string | null
          body_text?: string | null
          cc_addresses?: string | null
          created_at?: string
          document_id?: string | null
          document_number?: string | null
          folder?: string | null
          from_address: string
          from_name?: string | null
          id?: string
          is_priority?: boolean | null
          is_read?: boolean | null
          is_starred?: boolean | null
          provider_message_id?: string | null
          raw_mime?: string | null
          subject: string
          to_addresses: string
          user_id: string
        }
        Update: {
          app_source?: string | null
          body_html?: string | null
          body_text?: string | null
          cc_addresses?: string | null
          created_at?: string
          document_id?: string | null
          document_number?: string | null
          folder?: string | null
          from_address?: string
          from_name?: string | null
          id?: string
          is_priority?: boolean | null
          is_read?: boolean | null
          is_starred?: boolean | null
          provider_message_id?: string | null
          raw_mime?: string | null
          subject?: string
          to_addresses?: string
          user_id?: string
        }
        Relationships: []
      }
      sendy_mail_templates: {
        Row: {
          app: string
          body_template: string
          created_at: string
          doc_type: string
          id: string
          subject_template: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          app: string
          body_template: string
          created_at?: string
          doc_type: string
          id?: string
          subject_template: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          app?: string
          body_template?: string
          created_at?: string
          doc_type?: string
          id?: string
          subject_template?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      sendy_mailboxes: {
        Row: {
          created_at: string
          display_name: string
          local_part: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name: string
          local_part: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string
          local_part?: string
          user_id?: string
        }
        Relationships: []
      }
      sf_dedup_keys: {
        Row: {
          created_at: string | null
          dedup_key: string | null
          expires_at: string
          id: string
          key: string
          scenario_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          dedup_key?: string | null
          expires_at: string
          id?: string
          key: string
          scenario_id?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          dedup_key?: string | null
          expires_at?: string
          id?: string
          key?: string
          scenario_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sf_dedup_keys_scenario_id_fkey"
            columns: ["scenario_id"]
            isOneToOne: false
            referencedRelation: "sf_scenarios"
            referencedColumns: ["id"]
          },
        ]
      }
      sf_runs: {
        Row: {
          created_at: string | null
          duration_ms: number | null
          error_message: string | null
          finished_at: string | null
          id: string
          scenario_id: string | null
          started_at: string
          status: string
          step_results: Json | null
          steps: Json | null
          trigger_payload: Json | null
          trigger_type: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          duration_ms?: number | null
          error_message?: string | null
          finished_at?: string | null
          id?: string
          scenario_id?: string | null
          started_at?: string
          status?: string
          step_results?: Json | null
          steps?: Json | null
          trigger_payload?: Json | null
          trigger_type?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          duration_ms?: number | null
          error_message?: string | null
          finished_at?: string | null
          id?: string
          scenario_id?: string | null
          started_at?: string
          status?: string
          step_results?: Json | null
          steps?: Json | null
          trigger_payload?: Json | null
          trigger_type?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sf_runs_scenario_id_fkey"
            columns: ["scenario_id"]
            isOneToOne: false
            referencedRelation: "sf_scenarios"
            referencedColumns: ["id"]
          },
        ]
      }
      sf_scenarios: {
        Row: {
          created_at: string | null
          description: string | null
          edges: Json | null
          id: string
          is_active: boolean | null
          last_run_at: string | null
          last_run_status: string | null
          name: string
          next_run_at: string | null
          nodes: Json | null
          run_count: number | null
          runs_count: number | null
          status: string
          steps: NonNullable<Json>
          tags: string[] | null
          trigger_config: NonNullable<Json>
          trigger_type: string
          updated_at: string | null
          user_id: string | null
          variables: Json | null
          viewport: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          edges?: Json | null
          id?: string
          is_active?: boolean | null
          last_run_at?: string | null
          last_run_status?: string | null
          name: string
          next_run_at?: string | null
          nodes?: Json | null
          run_count?: number | null
          runs_count?: number | null
          status?: string
          steps?: NonNullable<Json>
          tags?: string[] | null
          trigger_config?: NonNullable<Json>
          trigger_type?: string
          updated_at?: string | null
          user_id?: string | null
          variables?: Json | null
          viewport?: Json | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          edges?: Json | null
          id?: string
          is_active?: boolean | null
          last_run_at?: string | null
          last_run_status?: string | null
          name?: string
          next_run_at?: string | null
          nodes?: Json | null
          run_count?: number | null
          runs_count?: number | null
          status?: string
          steps?: NonNullable<Json>
          tags?: string[] | null
          trigger_config?: NonNullable<Json>
          trigger_type?: string
          updated_at?: string | null
          user_id?: string | null
          variables?: Json | null
          viewport?: Json | null
        }
        Relationships: []
      }
      sf_settings: {
        Row: {
          api_key: string | null
          auto_sync_peppol: boolean | null
          created_at: string | null
          default_llm: string | null
          default_purchase_journal_code: string | null
          default_sale_journal_code: string | null
          default_vat_expense_account: string | null
          default_vat_income_account: string | null
          email_notifications: boolean | null
          id: string
          max_concurrency: number | null
          require_siret_validation: boolean | null
          retry_strategy: Json | null
          updated_at: string | null
          user_id: string | null
          webhook_secret: string | null
        }
        ComputedFields: never
        Insert: {
          api_key?: string | null
          auto_sync_peppol?: boolean | null
          created_at?: string | null
          default_llm?: string | null
          default_purchase_journal_code?: string | null
          default_sale_journal_code?: string | null
          default_vat_expense_account?: string | null
          default_vat_income_account?: string | null
          email_notifications?: boolean | null
          id?: string
          max_concurrency?: number | null
          require_siret_validation?: boolean | null
          retry_strategy?: Json | null
          updated_at?: string | null
          user_id?: string | null
          webhook_secret?: string | null
        }
        Update: {
          api_key?: string | null
          auto_sync_peppol?: boolean | null
          created_at?: string | null
          default_llm?: string | null
          default_purchase_journal_code?: string | null
          default_sale_journal_code?: string | null
          default_vat_expense_account?: string | null
          default_vat_income_account?: string | null
          email_notifications?: boolean | null
          id?: string
          max_concurrency?: number | null
          require_siret_validation?: boolean | null
          retry_strategy?: Json | null
          updated_at?: string | null
          user_id?: string | null
          webhook_secret?: string | null
        }
        Relationships: []
      }
      sf_transmissions: {
        Row: {
          attempts: number
          created_at: string | null
          destination: string
          direction: string | null
          error_log: string | null
          id: string
          odoo_move_id: string | null
          odoo_name: string | null
          organization_id: string | null
          payload: NonNullable<Json>
          payload_preview: string | null
          peppol_message_id: string | null
          peppol_status: string | null
          response: Json | null
          scenario_id: string | null
          sent_at: string
          source_app: string | null
          source_doc_id: string | null
          source_doc_ref: string | null
          status: string
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string | null
          destination: string
          direction?: string | null
          error_log?: string | null
          id?: string
          odoo_move_id?: string | null
          odoo_name?: string | null
          organization_id?: string | null
          payload?: NonNullable<Json>
          payload_preview?: string | null
          peppol_message_id?: string | null
          peppol_status?: string | null
          response?: Json | null
          scenario_id?: string | null
          sent_at?: string
          source_app?: string | null
          source_doc_id?: string | null
          source_doc_ref?: string | null
          status?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          attempts?: number
          created_at?: string | null
          destination?: string
          direction?: string | null
          error_log?: string | null
          id?: string
          odoo_move_id?: string | null
          odoo_name?: string | null
          organization_id?: string | null
          payload?: NonNullable<Json>
          payload_preview?: string | null
          peppol_message_id?: string | null
          peppol_status?: string | null
          response?: Json | null
          scenario_id?: string | null
          sent_at?: string
          source_app?: string | null
          source_doc_id?: string | null
          source_doc_ref?: string | null
          status?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sf_transmissions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sf_transmissions_scenario_id_fkey"
            columns: ["scenario_id"]
            isOneToOne: false
            referencedRelation: "sf_scenarios"
            referencedColumns: ["id"]
          },
        ]
      }
      sf_webhooks: {
        Row: {
          created_at: string | null
          id: string
          is_active: boolean | null
          name: string
          scenario_id: string | null
          token: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          scenario_id?: string | null
          token: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          scenario_id?: string | null
          token?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sf_webhooks_scenario_id_fkey"
            columns: ["scenario_id"]
            isOneToOne: false
            referencedRelation: "sf_scenarios"
            referencedColumns: ["id"]
          },
        ]
      }
      skc_accounting_entries: {
        Row: {
          company_id: string
          created_at: string | null
          created_by: string | null
          description: string
          entry_date: string
          entry_number: string | null
          id: string
          journal_id: string
          posted_at: string | null
          posted_by: string | null
          reference: string | null
          source_id: string | null
          source_type: string | null
          status: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string | null
          created_by?: string | null
          description: string
          entry_date: string
          entry_number?: string | null
          id?: string
          journal_id: string
          posted_at?: string | null
          posted_by?: string | null
          reference?: string | null
          source_id?: string | null
          source_type?: string | null
          status?: string
          updated_at?: string | null
        }
        Update: {
          company_id?: string
          created_at?: string | null
          created_by?: string | null
          description?: string
          entry_date?: string
          entry_number?: string | null
          id?: string
          journal_id?: string
          posted_at?: string | null
          posted_by?: string | null
          reference?: string | null
          source_id?: string | null
          source_type?: string | null
          status?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "skc_accounting_entries_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "skc_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skc_accounting_entries_journal_id_fkey"
            columns: ["journal_id"]
            isOneToOne: false
            referencedRelation: "skc_journals"
            referencedColumns: ["id"]
          },
        ]
      }
      skc_accounting_entry_lines: {
        Row: {
          account_id: string
          amount_currency: number | null
          company_id: string
          contact_id: string | null
          created_at: string | null
          credit: number
          currency_code: string
          debit: number
          entry_id: string
          id: string
          label: string
          lettered_at: string | null
          lettering_code: string | null
          line_number: number
          tax_rate_id: string | null
        }
        ComputedFields: never
        Insert: {
          account_id: string
          amount_currency?: number | null
          company_id: string
          contact_id?: string | null
          created_at?: string | null
          credit?: number
          currency_code?: string
          debit?: number
          entry_id: string
          id?: string
          label: string
          lettered_at?: string | null
          lettering_code?: string | null
          line_number?: number
          tax_rate_id?: string | null
        }
        Update: {
          account_id?: string
          amount_currency?: number | null
          company_id?: string
          contact_id?: string | null
          created_at?: string | null
          credit?: number
          currency_code?: string
          debit?: number
          entry_id?: string
          id?: string
          label?: string
          lettered_at?: string | null
          lettering_code?: string | null
          line_number?: number
          tax_rate_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "skc_accounting_entry_lines_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "skc_chart_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skc_accounting_entry_lines_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "skc_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skc_accounting_entry_lines_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "skc_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skc_accounting_entry_lines_entry_id_fkey"
            columns: ["entry_id"]
            isOneToOne: false
            referencedRelation: "skc_accounting_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skc_accounting_entry_lines_tax_rate_id_fkey"
            columns: ["tax_rate_id"]
            isOneToOne: false
            referencedRelation: "skc_tax_rates"
            referencedColumns: ["id"]
          },
        ]
      }
      skc_bank_accounts: {
        Row: {
          account_id: string
          company_id: string
          created_at: string | null
          currency_code: string
          display_name: string
          id: string
          is_active: boolean
          journal_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          account_id: string
          company_id: string
          created_at?: string | null
          currency_code?: string
          display_name: string
          id?: string
          is_active?: boolean
          journal_id: string
          updated_at?: string | null
        }
        Update: {
          account_id?: string
          company_id?: string
          created_at?: string | null
          currency_code?: string
          display_name?: string
          id?: string
          is_active?: boolean
          journal_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "skc_bank_accounts_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "skc_chart_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skc_bank_accounts_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "skc_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skc_bank_accounts_journal_id_fkey"
            columns: ["journal_id"]
            isOneToOne: false
            referencedRelation: "skc_journals"
            referencedColumns: ["id"]
          },
        ]
      }
      skc_bank_transactions: {
        Row: {
          amount: number
          bank_account_id: string
          company_id: string
          created_at: string | null
          currency_code: string
          description: string
          external_transaction_id: string | null
          id: string
          imported_at: string
          matched_entry_line_id: string | null
          status: string
          transaction_date: string
          value_date: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          bank_account_id: string
          company_id: string
          created_at?: string | null
          currency_code?: string
          description: string
          external_transaction_id?: string | null
          id?: string
          imported_at?: string
          matched_entry_line_id?: string | null
          status?: string
          transaction_date: string
          value_date?: string | null
        }
        Update: {
          amount?: number
          bank_account_id?: string
          company_id?: string
          created_at?: string | null
          currency_code?: string
          description?: string
          external_transaction_id?: string | null
          id?: string
          imported_at?: string
          matched_entry_line_id?: string | null
          status?: string
          transaction_date?: string
          value_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "skc_bank_transactions_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "skc_bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skc_bank_transactions_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "skc_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skc_bank_transactions_matched_entry_line_id_fkey"
            columns: ["matched_entry_line_id"]
            isOneToOne: false
            referencedRelation: "skc_accounting_entry_lines"
            referencedColumns: ["id"]
          },
        ]
      }
      skc_chart_accounts: {
        Row: {
          account_type: string
          code: string
          company_id: string
          created_at: string | null
          id: string
          is_active: boolean
          is_reconcilable: boolean
          name: string
          parent_account_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          account_type: string
          code: string
          company_id: string
          created_at?: string | null
          id?: string
          is_active?: boolean
          is_reconcilable?: boolean
          name: string
          parent_account_id?: string | null
          updated_at?: string | null
        }
        Update: {
          account_type?: string
          code?: string
          company_id?: string
          created_at?: string | null
          id?: string
          is_active?: boolean
          is_reconcilable?: boolean
          name?: string
          parent_account_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "skc_chart_accounts_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "skc_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skc_chart_accounts_parent_account_id_fkey"
            columns: ["parent_account_id"]
            isOneToOne: false
            referencedRelation: "skc_chart_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      skc_companies: {
        Row: {
          country_code: string
          created_at: string | null
          created_by: string
          currency_code: string
          fiscal_year_start_month: number
          id: string
          instance_key: string
          legal_name: string | null
          name: string
          siret: string | null
          territory_code: string
          updated_at: string | null
          vat_number: string | null
        }
        ComputedFields: never
        Insert: {
          country_code?: string
          created_at?: string | null
          created_by: string
          currency_code?: string
          fiscal_year_start_month?: number
          id?: string
          instance_key?: string
          legal_name?: string | null
          name: string
          siret?: string | null
          territory_code?: string
          updated_at?: string | null
          vat_number?: string | null
        }
        Update: {
          country_code?: string
          created_at?: string | null
          created_by?: string
          currency_code?: string
          fiscal_year_start_month?: number
          id?: string
          instance_key?: string
          legal_name?: string | null
          name?: string
          siret?: string | null
          territory_code?: string
          updated_at?: string | null
          vat_number?: string | null
        }
        Relationships: []
      }
      skc_company_memberships: {
        Row: {
          company_id: string
          created_at: string | null
          id: string
          role: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string | null
          id?: string
          role?: string
          status?: string
          user_id: string
        }
        Update: {
          company_id?: string
          created_at?: string | null
          id?: string
          role?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "skc_company_memberships_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "skc_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      skc_contacts: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          city: string | null
          company_id: string
          contact_type: string
          country_code: string | null
          created_at: string | null
          customer_code: string | null
          display_name: string
          email: string | null
          id: string
          is_active: boolean
          is_customer: boolean
          is_supplier: boolean
          legal_name: string | null
          phone: string | null
          postal_code: string | null
          siret: string | null
          supplier_code: string | null
          updated_at: string | null
          vat_number: string | null
        }
        ComputedFields: never
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          city?: string | null
          company_id: string
          contact_type?: string
          country_code?: string | null
          created_at?: string | null
          customer_code?: string | null
          display_name: string
          email?: string | null
          id?: string
          is_active?: boolean
          is_customer?: boolean
          is_supplier?: boolean
          legal_name?: string | null
          phone?: string | null
          postal_code?: string | null
          siret?: string | null
          supplier_code?: string | null
          updated_at?: string | null
          vat_number?: string | null
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          city?: string | null
          company_id?: string
          contact_type?: string
          country_code?: string | null
          created_at?: string | null
          customer_code?: string | null
          display_name?: string
          email?: string | null
          id?: string
          is_active?: boolean
          is_customer?: boolean
          is_supplier?: boolean
          legal_name?: string | null
          phone?: string | null
          postal_code?: string | null
          siret?: string | null
          supplier_code?: string | null
          updated_at?: string | null
          vat_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "skc_contacts_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "skc_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      skc_fiscal_periods: {
        Row: {
          company_id: string
          created_at: string | null
          end_date: string
          id: string
          is_locked: boolean
          name: string
          start_date: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string | null
          end_date: string
          id?: string
          is_locked?: boolean
          name: string
          start_date: string
          updated_at?: string | null
        }
        Update: {
          company_id?: string
          created_at?: string | null
          end_date?: string
          id?: string
          is_locked?: boolean
          name?: string
          start_date?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "skc_fiscal_periods_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "skc_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      skc_invoice_documents: {
        Row: {
          accounting_entry_id: string | null
          company_id: string
          contact_id: string
          created_at: string | null
          created_by: string | null
          currency_code: string
          due_date: string | null
          id: string
          invoice_number: string | null
          invoice_type: string
          issue_date: string
          journal_id: string
          notes: string | null
          status: string
          subtotal: number
          supplier_reference: string | null
          tax_total: number
          total: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          accounting_entry_id?: string | null
          company_id: string
          contact_id: string
          created_at?: string | null
          created_by?: string | null
          currency_code?: string
          due_date?: string | null
          id?: string
          invoice_number?: string | null
          invoice_type: string
          issue_date: string
          journal_id: string
          notes?: string | null
          status?: string
          subtotal?: number
          supplier_reference?: string | null
          tax_total?: number
          total?: number
          updated_at?: string | null
        }
        Update: {
          accounting_entry_id?: string | null
          company_id?: string
          contact_id?: string
          created_at?: string | null
          created_by?: string | null
          currency_code?: string
          due_date?: string | null
          id?: string
          invoice_number?: string | null
          invoice_type?: string
          issue_date?: string
          journal_id?: string
          notes?: string | null
          status?: string
          subtotal?: number
          supplier_reference?: string | null
          tax_total?: number
          total?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "skc_invoice_documents_accounting_entry_id_fkey"
            columns: ["accounting_entry_id"]
            isOneToOne: false
            referencedRelation: "skc_accounting_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skc_invoice_documents_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "skc_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skc_invoice_documents_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "skc_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skc_invoice_documents_journal_id_fkey"
            columns: ["journal_id"]
            isOneToOne: false
            referencedRelation: "skc_journals"
            referencedColumns: ["id"]
          },
        ]
      }
      skc_invoice_lines: {
        Row: {
          account_id: string | null
          company_id: string
          created_at: string | null
          description: string
          discount_percent: number
          id: string
          invoice_id: string
          line_number: number
          line_subtotal: number
          line_tax: number
          quantity: number
          tax_rate_id: string | null
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          company_id: string
          created_at?: string | null
          description: string
          discount_percent?: number
          id?: string
          invoice_id: string
          line_number?: number
          line_subtotal?: number
          line_tax?: number
          quantity?: number
          tax_rate_id?: string | null
          unit_price?: number
        }
        Update: {
          account_id?: string | null
          company_id?: string
          created_at?: string | null
          description?: string
          discount_percent?: number
          id?: string
          invoice_id?: string
          line_number?: number
          line_subtotal?: number
          line_tax?: number
          quantity?: number
          tax_rate_id?: string | null
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "skc_invoice_lines_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "skc_chart_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skc_invoice_lines_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "skc_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skc_invoice_lines_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "skc_invoice_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skc_invoice_lines_tax_rate_id_fkey"
            columns: ["tax_rate_id"]
            isOneToOne: false
            referencedRelation: "skc_tax_rates"
            referencedColumns: ["id"]
          },
        ]
      }
      skc_journals: {
        Row: {
          code: string
          company_id: string
          created_at: string | null
          currency_code: string
          default_account_id: string | null
          id: string
          is_active: boolean
          journal_type: string
          name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          company_id: string
          created_at?: string | null
          currency_code?: string
          default_account_id?: string | null
          id?: string
          is_active?: boolean
          journal_type: string
          name: string
          updated_at?: string | null
        }
        Update: {
          code?: string
          company_id?: string
          created_at?: string | null
          currency_code?: string
          default_account_id?: string | null
          id?: string
          is_active?: boolean
          journal_type?: string
          name?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "skc_journals_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "skc_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skc_journals_default_account_id_fkey"
            columns: ["default_account_id"]
            isOneToOne: false
            referencedRelation: "skc_chart_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      skc_payments: {
        Row: {
          accounting_entry_id: string | null
          amount: number
          company_id: string
          created_at: string | null
          created_by: string | null
          currency_code: string
          id: string
          invoice_id: string
          payment_date: string
          payment_method: string
          reference: string | null
          status: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          accounting_entry_id?: string | null
          amount?: number
          company_id: string
          created_at?: string | null
          created_by?: string | null
          currency_code?: string
          id?: string
          invoice_id: string
          payment_date: string
          payment_method?: string
          reference?: string | null
          status?: string
          updated_at?: string | null
        }
        Update: {
          accounting_entry_id?: string | null
          amount?: number
          company_id?: string
          created_at?: string | null
          created_by?: string | null
          currency_code?: string
          id?: string
          invoice_id?: string
          payment_date?: string
          payment_method?: string
          reference?: string | null
          status?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "skc_payments_accounting_entry_id_fkey"
            columns: ["accounting_entry_id"]
            isOneToOne: false
            referencedRelation: "skc_accounting_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skc_payments_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "skc_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skc_payments_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "skc_invoice_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      skc_tax_rates: {
        Row: {
          applies_to: string
          code: string
          company_id: string
          created_at: string | null
          id: string
          is_active: boolean
          is_price_included: boolean
          name: string
          rate_percent: number
          tax_account_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          applies_to?: string
          code: string
          company_id: string
          created_at?: string | null
          id?: string
          is_active?: boolean
          is_price_included?: boolean
          name: string
          rate_percent?: number
          tax_account_id?: string | null
          updated_at?: string | null
        }
        Update: {
          applies_to?: string
          code?: string
          company_id?: string
          created_at?: string | null
          id?: string
          is_active?: boolean
          is_price_included?: boolean
          name?: string
          rate_percent?: number
          tax_account_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "skc_tax_rates_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "skc_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skc_tax_rates_tax_account_id_fkey"
            columns: ["tax_account_id"]
            isOneToOne: false
            referencedRelation: "skc_chart_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      skt_channel_members: {
        Row: {
          channel_id: string
          id: string
          joined_at: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          channel_id: string
          id?: string
          joined_at?: string
          role?: string
          user_id: string
        }
        Update: {
          channel_id?: string
          id?: string
          joined_at?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "skt_channel_members_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "skt_channels"
            referencedColumns: ["id"]
          },
        ]
      }
      skt_channels: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          name: string
          slug: string
          type: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          name: string
          slug: string
          type?: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          name?: string
          slug?: string
          type?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      skt_message_reactions: {
        Row: {
          created_at: string | null
          emoji: string
          id: string
          message_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          emoji: string
          id?: string
          message_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          emoji?: string
          id?: string
          message_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "skt_message_reactions_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "skt_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      skt_messages: {
        Row: {
          audio_duration: number | null
          channel_id: string
          content: string
          created_at: string | null
          file_name: string | null
          file_size: number | null
          file_type: string | null
          file_url: string | null
          id: string
          is_edited: boolean | null
          message_type: string | null
          parent_id: string | null
          parent_message_id: string | null
          pinned: boolean | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          audio_duration?: number | null
          channel_id: string
          content: string
          created_at?: string | null
          file_name?: string | null
          file_size?: number | null
          file_type?: string | null
          file_url?: string | null
          id?: string
          is_edited?: boolean | null
          message_type?: string | null
          parent_id?: string | null
          parent_message_id?: string | null
          pinned?: boolean | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          audio_duration?: number | null
          channel_id?: string
          content?: string
          created_at?: string | null
          file_name?: string | null
          file_size?: number | null
          file_type?: string | null
          file_url?: string | null
          id?: string
          is_edited?: boolean | null
          message_type?: string | null
          parent_id?: string | null
          parent_message_id?: string | null
          pinned?: boolean | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "skt_messages_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "skt_channels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skt_messages_parent_message_id_fkey"
            columns: ["parent_message_id"]
            isOneToOne: false
            referencedRelation: "skt_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      skt_profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          full_name: string
          id: string
          is_online: boolean | null
          last_seen_at: string | null
          status_text: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          full_name: string
          id: string
          is_online?: boolean | null
          last_seen_at?: string | null
          status_text?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          full_name?: string
          id?: string
          is_online?: boolean | null
          last_seen_at?: string | null
          status_text?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      skycloud_activities: {
        Row: {
          action: string
          created_at: string | null
          file_name: string
          id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string | null
          file_name: string
          id?: string
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string | null
          file_name?: string
          id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      skycloud_files: {
        Row: {
          created_at: string | null
          deleted_at: string | null
          encrypted: boolean | null
          favorite: boolean | null
          folder_id: string | null
          id: string
          is_favorite: boolean
          is_trashed: boolean
          mime_type: string
          name: string
          size: number
          source: string | null
          storage_path: string
          tags: string[] | null
          trashed_at: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          deleted_at?: string | null
          encrypted?: boolean | null
          favorite?: boolean | null
          folder_id?: string | null
          id?: string
          is_favorite?: boolean
          is_trashed?: boolean
          mime_type: string
          name: string
          size?: number
          source?: string | null
          storage_path: string
          tags?: string[] | null
          trashed_at?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          deleted_at?: string | null
          encrypted?: boolean | null
          favorite?: boolean | null
          folder_id?: string | null
          id?: string
          is_favorite?: boolean
          is_trashed?: boolean
          mime_type?: string
          name?: string
          size?: number
          source?: string | null
          storage_path?: string
          tags?: string[] | null
          trashed_at?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "skycloud_files_folder_id_fkey"
            columns: ["folder_id"]
            isOneToOne: false
            referencedRelation: "skycloud_folders"
            referencedColumns: ["id"]
          },
        ]
      }
      skycloud_folders: {
        Row: {
          color: string | null
          created_at: string | null
          id: string
          name: string
          parent_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string | null
          id?: string
          name: string
          parent_id?: string | null
          user_id?: string | null
        }
        Update: {
          color?: string | null
          created_at?: string | null
          id?: string
          name?: string
          parent_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "skycloud_folders_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "skycloud_folders"
            referencedColumns: ["id"]
          },
        ]
      }
      skycloud_shares: {
        Row: {
          created_at: string | null
          expires_at: string | null
          file_id: string
          id: string
          password_hash: string | null
          permission: string | null
          token: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          expires_at?: string | null
          file_id: string
          id?: string
          password_hash?: string | null
          permission?: string | null
          token: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          expires_at?: string | null
          file_id?: string
          id?: string
          password_hash?: string | null
          permission?: string | null
          token?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "skycloud_shares_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: false
            referencedRelation: "skycloud_files"
            referencedColumns: ["id"]
          },
        ]
      }
      skydoc_documents: {
        Row: {
          content: string
          created_at: string | null
          id: string
          metadata: Json | null
          plain_text: string | null
          status: string | null
          title: string
          updated_at: string | null
          user_id: string | null
          version: number | null
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string | null
          id?: string
          metadata?: Json | null
          plain_text?: string | null
          status?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string | null
          version?: number | null
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          metadata?: Json | null
          plain_text?: string | null
          status?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string | null
          version?: number | null
        }
        Relationships: []
      }
      skydoc_messages: {
        Row: {
          content: string
          created_at: string | null
          document_id: string
          id: string
          role: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          document_id: string
          id?: string
          role: string
          user_id?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          document_id?: string
          id?: string
          role?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "skydoc_messages_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "skydoc_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      skytab_sheets: {
        Row: {
          columns: NonNullable<Json>
          config: Json | null
          created_at: string | null
          current_index: number | null
          data: NonNullable<Json>
          data_text: string | null
          history: Json | null
          id: string
          name: string | null
          title: string
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          columns?: NonNullable<Json>
          config?: Json | null
          created_at?: string | null
          current_index?: number | null
          data?: NonNullable<Json>
          data_text?: string | null
          history?: Json | null
          id?: string
          name?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          columns?: NonNullable<Json>
          config?: Json | null
          created_at?: string | null
          current_index?: number | null
          data?: NonNullable<Json>
          data_text?: string | null
          history?: Json | null
          id?: string
          name?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      skytask_lists: {
        Row: {
          color: string | null
          created_at: string
          icon: string | null
          id: string
          name: string
          organization_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          name: string
          organization_id?: string | null
          user_id: string
        }
        Update: {
          color?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          name?: string
          organization_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "skytask_lists_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      skytask_notes: {
        Row: {
          category: string | null
          color: string | null
          content: string
          created_at: string
          id: string
          organization_id: string | null
          pinned: boolean | null
          title: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          color?: string | null
          content: string
          created_at?: string
          id?: string
          organization_id?: string | null
          pinned?: boolean | null
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          category?: string | null
          color?: string | null
          content?: string
          created_at?: string
          id?: string
          organization_id?: string | null
          pinned?: boolean | null
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "skytask_notes_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      skytask_tasks: {
        Row: {
          completed: boolean | null
          completed_at: string | null
          created_at: string
          description: string | null
          due_at: string | null
          due_date: string | null
          id: string
          list_id: string | null
          organization_id: string | null
          priority: string | null
          reminder: string | null
          status: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_at?: string | null
          due_date?: string | null
          id?: string
          list_id?: string | null
          organization_id?: string | null
          priority?: string | null
          reminder?: string | null
          status?: string | null
          title: string
          user_id: string
        }
        Update: {
          completed?: boolean | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_at?: string | null
          due_date?: string | null
          id?: string
          list_id?: string | null
          organization_id?: string | null
          priority?: string | null
          reminder?: string | null
          status?: string | null
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "skytask_tasks_list_id_fkey"
            columns: ["list_id"]
            isOneToOne: false
            referencedRelation: "skytask_lists"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skytask_tasks_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      skytask_user_settings: {
        Row: {
          accent: string | null
          compact: boolean | null
          daily_goal: number | null
          display_name: string | null
          notifications: boolean | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accent?: string | null
          compact?: boolean | null
          daily_goal?: number | null
          display_name?: string | null
          notifications?: boolean | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          accent?: string | null
          compact?: boolean | null
          daily_goal?: number | null
          display_name?: string | null
          notifications?: boolean | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      sl_links: {
        Row: {
          clicks: number
          code: string
          created_at: string | null
          id: string
          original_url: string
          title: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          clicks?: number
          code: string
          created_at?: string | null
          id?: string
          original_url: string
          title?: string | null
          user_id?: string | null
        }
        Update: {
          clicks?: number
          code?: string
          created_at?: string | null
          id?: string
          original_url?: string
          title?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      sl_visits: {
        Row: {
          created_at: string | null
          device: string | null
          id: string
          link_id: string
          source: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          device?: string | null
          id?: string
          link_id: string
          source?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          device?: string | null
          id?: string
          link_id?: string
          source?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sl_visits_link_id_fkey"
            columns: ["link_id"]
            isOneToOne: false
            referencedRelation: "sl_links"
            referencedColumns: ["id"]
          },
        ]
      }
      sp_assets: {
        Row: {
          category: string | null
          created_at: string
          file_name: string
          file_size: number
          file_type: string
          folder: string | null
          id: string
          leonardo_init_image_id: string | null
          metadata: NonNullable<Json>
          name: string | null
          public_url: string | null
          storage_path: string | null
          tags: string[]
          updated_at: string | null
          url: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          file_name: string
          file_size?: number
          file_type: string
          folder?: string | null
          id?: string
          leonardo_init_image_id?: string | null
          metadata?: NonNullable<Json>
          name?: string | null
          public_url?: string | null
          storage_path?: string | null
          tags?: string[]
          updated_at?: string | null
          url: string
          user_id: string
        }
        Update: {
          category?: string | null
          created_at?: string
          file_name?: string
          file_size?: number
          file_type?: string
          folder?: string | null
          id?: string
          leonardo_init_image_id?: string | null
          metadata?: NonNullable<Json>
          name?: string | null
          public_url?: string | null
          storage_path?: string | null
          tags?: string[]
          updated_at?: string | null
          url?: string
          user_id?: string
        }
        Relationships: []
      }
      sp_brand_kits: {
        Row: {
          assets: NonNullable<Json>
          brand_essence: string | null
          color_language: string | null
          colors: NonNullable<Json>
          composition_rules: string | null
          created_at: string
          description: string | null
          editorial_line: string | null
          fonts: NonNullable<Json>
          forbidden_elements: string[] | null
          id: string
          is_active: boolean | null
          is_default: boolean
          lighting_signature: string | null
          logo_dark_url: string | null
          logo_icon_url: string | null
          logo_url: string | null
          mascot_avatar_url: string | null
          mascot_description: string | null
          mascot_name: string | null
          mascot_style: string | null
          mood_keywords: string[] | null
          name: string
          negative_prompt: string | null
          palette: Json | null
          reference_notes: string | null
          tagline: string | null
          target_audience: string | null
          texture_materials: string | null
          tone_of_voice: string | null
          updated_at: string
          user_id: string
          voice_and_tone: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          assets?: NonNullable<Json>
          brand_essence?: string | null
          color_language?: string | null
          colors?: NonNullable<Json>
          composition_rules?: string | null
          created_at?: string
          description?: string | null
          editorial_line?: string | null
          fonts?: NonNullable<Json>
          forbidden_elements?: string[] | null
          id?: string
          is_active?: boolean | null
          is_default?: boolean
          lighting_signature?: string | null
          logo_dark_url?: string | null
          logo_icon_url?: string | null
          logo_url?: string | null
          mascot_avatar_url?: string | null
          mascot_description?: string | null
          mascot_name?: string | null
          mascot_style?: string | null
          mood_keywords?: string[] | null
          name: string
          negative_prompt?: string | null
          palette?: Json | null
          reference_notes?: string | null
          tagline?: string | null
          target_audience?: string | null
          texture_materials?: string | null
          tone_of_voice?: string | null
          updated_at?: string
          user_id: string
          voice_and_tone?: NonNullable<Json>
        }
        Update: {
          assets?: NonNullable<Json>
          brand_essence?: string | null
          color_language?: string | null
          colors?: NonNullable<Json>
          composition_rules?: string | null
          created_at?: string
          description?: string | null
          editorial_line?: string | null
          fonts?: NonNullable<Json>
          forbidden_elements?: string[] | null
          id?: string
          is_active?: boolean | null
          is_default?: boolean
          lighting_signature?: string | null
          logo_dark_url?: string | null
          logo_icon_url?: string | null
          logo_url?: string | null
          mascot_avatar_url?: string | null
          mascot_description?: string | null
          mascot_name?: string | null
          mascot_style?: string | null
          mood_keywords?: string[] | null
          name?: string
          negative_prompt?: string | null
          palette?: Json | null
          reference_notes?: string | null
          tagline?: string | null
          target_audience?: string | null
          texture_materials?: string | null
          tone_of_voice?: string | null
          updated_at?: string
          user_id?: string
          voice_and_tone?: NonNullable<Json>
        }
        Relationships: []
      }
      sp_drive_accounts: {
        Row: {
          access_token: string | null
          access_token_expires_at: string | null
          auto_enabled: boolean
          auto_settings: NonNullable<Json>
          created_at: string
          google_email: string | null
          last_checked_at: string | null
          last_error: string | null
          output_folder_id: string | null
          output_folder_name: string | null
          refresh_token: string
          updated_at: string
          user_id: string
          watch_folder_id: string | null
          watch_folder_name: string | null
        }
        ComputedFields: never
        Insert: {
          access_token?: string | null
          access_token_expires_at?: string | null
          auto_enabled?: boolean
          auto_settings?: NonNullable<Json>
          created_at?: string
          google_email?: string | null
          last_checked_at?: string | null
          last_error?: string | null
          output_folder_id?: string | null
          output_folder_name?: string | null
          refresh_token: string
          updated_at?: string
          user_id: string
          watch_folder_id?: string | null
          watch_folder_name?: string | null
        }
        Update: {
          access_token?: string | null
          access_token_expires_at?: string | null
          auto_enabled?: boolean
          auto_settings?: NonNullable<Json>
          created_at?: string
          google_email?: string | null
          last_checked_at?: string | null
          last_error?: string | null
          output_folder_id?: string | null
          output_folder_name?: string | null
          refresh_token?: string
          updated_at?: string
          user_id?: string
          watch_folder_id?: string | null
          watch_folder_name?: string | null
        }
        Relationships: []
      }
      sp_drive_imports: {
        Row: {
          created_at: string
          error: string | null
          error_message: string | null
          file_id: string
          file_name: string
          file_size: number | null
          generation_id: string | null
          id: string
          shoot_id: string | null
          status: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          error_message?: string | null
          file_id: string
          file_name: string
          file_size?: number | null
          generation_id?: string | null
          id?: string
          shoot_id?: string | null
          status?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          error?: string | null
          error_message?: string | null
          file_id?: string
          file_name?: string
          file_size?: number | null
          generation_id?: string | null
          id?: string
          shoot_id?: string | null
          status?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sp_drive_imports_generation_id_fkey"
            columns: ["generation_id"]
            isOneToOne: false
            referencedRelation: "sp_generations"
            referencedColumns: ["id"]
          },
        ]
      }
      sp_generations: {
        Row: {
          aspect_ratio: string
          asset_id: string | null
          brand_kit_id: string | null
          camera: string | null
          created_at: string
          engine: string
          error: string | null
          error_message: string | null
          final_prompt: string | null
          generation_time_ms: number | null
          id: string
          image_url: string | null
          images: string[] | null
          is_favorite: boolean
          metadata: NonNullable<Json>
          model_id: string | null
          negative_prompt: string | null
          params: Json | null
          prompt: string
          prompt_strength: number | null
          provider_generation_id: string | null
          reference_image_url: string | null
          scene_brief: string | null
          seed: number | null
          shot_id: string | null
          status: string
          thumbnail_url: string | null
          title: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aspect_ratio: string
          asset_id?: string | null
          brand_kit_id?: string | null
          camera?: string | null
          created_at?: string
          engine: string
          error?: string | null
          error_message?: string | null
          final_prompt?: string | null
          generation_time_ms?: number | null
          id?: string
          image_url?: string | null
          images?: string[] | null
          is_favorite?: boolean
          metadata?: NonNullable<Json>
          model_id?: string | null
          negative_prompt?: string | null
          params?: Json | null
          prompt: string
          prompt_strength?: number | null
          provider_generation_id?: string | null
          reference_image_url?: string | null
          scene_brief?: string | null
          seed?: number | null
          shot_id?: string | null
          status?: string
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          aspect_ratio?: string
          asset_id?: string | null
          brand_kit_id?: string | null
          camera?: string | null
          created_at?: string
          engine?: string
          error?: string | null
          error_message?: string | null
          final_prompt?: string | null
          generation_time_ms?: number | null
          id?: string
          image_url?: string | null
          images?: string[] | null
          is_favorite?: boolean
          metadata?: NonNullable<Json>
          model_id?: string | null
          negative_prompt?: string | null
          params?: Json | null
          prompt?: string
          prompt_strength?: number | null
          provider_generation_id?: string | null
          reference_image_url?: string | null
          scene_brief?: string | null
          seed?: number | null
          shot_id?: string | null
          status?: string
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sp_generations_shot_id_fkey"
            columns: ["shot_id"]
            isOneToOne: false
            referencedRelation: "sp_shots"
            referencedColumns: ["id"]
          },
        ]
      }
      sp_oauth_states: {
        Row: {
          created_at: string
          state: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          state: string
          user_id: string
        }
        Update: {
          created_at?: string
          state?: string
          user_id?: string
        }
        Relationships: []
      }
      sp_settings: {
        Row: {
          created_at: string
          default_engine: string
          default_model_id: string | null
          leonardo_api_key: string | null
          preferences: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          default_engine: string
          default_model_id?: string | null
          leonardo_api_key?: string | null
          preferences?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          default_engine?: string
          default_model_id?: string | null
          leonardo_api_key?: string | null
          preferences?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      sp_shoots: {
        Row: {
          analysis: string | null
          brand_kit_id: string | null
          created_at: string
          description: string | null
          drive_upload_status: string | null
          id: string
          metadata: NonNullable<Json>
          origin: string | null
          product_name: string | null
          settings: Json | null
          source_path: string | null
          status: string
          style_preset_id: string | null
          tags: string[]
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analysis?: string | null
          brand_kit_id?: string | null
          created_at?: string
          description?: string | null
          drive_upload_status?: string | null
          id?: string
          metadata?: NonNullable<Json>
          origin?: string | null
          product_name?: string | null
          settings?: Json | null
          source_path?: string | null
          status?: string
          style_preset_id?: string | null
          tags?: string[]
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          analysis?: string | null
          brand_kit_id?: string | null
          created_at?: string
          description?: string | null
          drive_upload_status?: string | null
          id?: string
          metadata?: NonNullable<Json>
          origin?: string | null
          product_name?: string | null
          settings?: Json | null
          source_path?: string | null
          status?: string
          style_preset_id?: string | null
          tags?: string[]
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sp_shoots_brand_kit_id_fkey"
            columns: ["brand_kit_id"]
            isOneToOne: false
            referencedRelation: "sp_brand_kits"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sp_shoots_style_preset_id_fkey"
            columns: ["style_preset_id"]
            isOneToOne: false
            referencedRelation: "sp_style_presets"
            referencedColumns: ["id"]
          },
        ]
      }
      sp_shots: {
        Row: {
          aspect_ratio: string
          camera_angle: string | null
          created_at: string
          error: string | null
          id: string
          image_path: string | null
          intent: string | null
          lighting: string | null
          negative_prompt: string | null
          position: number | null
          prompt: string
          reference_image_url: string | null
          shoot_id: string
          status: string
          title: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aspect_ratio: string
          camera_angle?: string | null
          created_at?: string
          error?: string | null
          id?: string
          image_path?: string | null
          intent?: string | null
          lighting?: string | null
          negative_prompt?: string | null
          position?: number | null
          prompt: string
          reference_image_url?: string | null
          shoot_id: string
          status?: string
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          aspect_ratio?: string
          camera_angle?: string | null
          created_at?: string
          error?: string | null
          id?: string
          image_path?: string | null
          intent?: string | null
          lighting?: string | null
          negative_prompt?: string | null
          position?: number | null
          prompt?: string
          reference_image_url?: string | null
          shoot_id?: string
          status?: string
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sp_shots_shoot_id_fkey"
            columns: ["shoot_id"]
            isOneToOne: false
            referencedRelation: "sp_shoots"
            referencedColumns: ["id"]
          },
        ]
      }
      sp_style_presets: {
        Row: {
          brand_kit_id: string | null
          category: string
          config: Json | null
          created_at: string
          description: string | null
          id: string
          is_public: boolean
          name: string
          preview_url: string | null
          prompt_modifiers: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brand_kit_id?: string | null
          category: string
          config?: Json | null
          created_at?: string
          description?: string | null
          id?: string
          is_public?: boolean
          name: string
          preview_url?: string | null
          prompt_modifiers: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          brand_kit_id?: string | null
          category?: string
          config?: Json | null
          created_at?: string
          description?: string | null
          id?: string
          is_public?: boolean
          name?: string
          preview_url?: string | null
          prompt_modifiers?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      sqr_codes: {
        Row: {
          config: NonNullable<Json>
          created_at: string | null
          dynamic: boolean | null
          id: string
          name: string
          slug: string | null
          url: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          config?: NonNullable<Json>
          created_at?: string | null
          dynamic?: boolean | null
          id?: string
          name: string
          slug?: string | null
          url: string
          user_id?: string | null
        }
        Update: {
          config?: NonNullable<Json>
          created_at?: string | null
          dynamic?: boolean | null
          id?: string
          name?: string
          slug?: string | null
          url?: string
          user_id?: string | null
        }
        Relationships: []
      }
      sqr_scans: {
        Row: {
          browser: string | null
          city: string | null
          country: string | null
          device: string | null
          id: string
          os: string | null
          qr_id: string
          scanned_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          browser?: string | null
          city?: string | null
          country?: string | null
          device?: string | null
          id?: string
          os?: string | null
          qr_id: string
          scanned_at?: string
          user_id?: string | null
        }
        Update: {
          browser?: string | null
          city?: string | null
          country?: string | null
          device?: string | null
          id?: string
          os?: string | null
          qr_id?: string
          scanned_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sqr_scans_qr_id_fkey"
            columns: ["qr_id"]
            isOneToOne: false
            referencedRelation: "sqr_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      st_agents: {
        Row: {
          autonomy_config: NonNullable<Json>
          autonomy_level: string
          avatar_url: string | null
          bio: string | null
          color: string | null
          created_at: string | null
          department: string
          id: string
          is_active: boolean
          is_chief: boolean | null
          lab_apps: string[] | null
          model: string | null
          name: string
          pos_x: number | null
          pos_y: number | null
          role: string
          skills: string[] | null
          status: string | null
          system_prompt: string | null
          team_id: string
          temperature: number | null
          tone: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          autonomy_config?: NonNullable<Json>
          autonomy_level?: string
          avatar_url?: string | null
          bio?: string | null
          color?: string | null
          created_at?: string | null
          department: string
          id?: string
          is_active?: boolean
          is_chief?: boolean | null
          lab_apps?: string[] | null
          model?: string | null
          name: string
          pos_x?: number | null
          pos_y?: number | null
          role: string
          skills?: string[] | null
          status?: string | null
          system_prompt?: string | null
          team_id: string
          temperature?: number | null
          tone?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          autonomy_config?: NonNullable<Json>
          autonomy_level?: string
          avatar_url?: string | null
          bio?: string | null
          color?: string | null
          created_at?: string | null
          department?: string
          id?: string
          is_active?: boolean
          is_chief?: boolean | null
          lab_apps?: string[] | null
          model?: string | null
          name?: string
          pos_x?: number | null
          pos_y?: number | null
          role?: string
          skills?: string[] | null
          status?: string | null
          system_prompt?: string | null
          team_id?: string
          temperature?: number | null
          tone?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "st_agents_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "st_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      st_approvals: {
        Row: {
          action_payload: NonNullable<Json>
          action_type: string
          agent_id: string | null
          created_at: string | null
          decided_at: string | null
          decided_by: string | null
          decision_notes: string | null
          description: string | null
          id: string
          metadata: Json | null
          rejection_reason: string | null
          routine_id: string | null
          run_id: string | null
          status: string
          target_action: string | null
          target_app: string | null
          task_id: string | null
          team_id: string
          title: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_payload?: NonNullable<Json>
          action_type: string
          agent_id?: string | null
          created_at?: string | null
          decided_at?: string | null
          decided_by?: string | null
          decision_notes?: string | null
          description?: string | null
          id?: string
          metadata?: Json | null
          rejection_reason?: string | null
          routine_id?: string | null
          run_id?: string | null
          status?: string
          target_action?: string | null
          target_app?: string | null
          task_id?: string | null
          team_id: string
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          action_payload?: NonNullable<Json>
          action_type?: string
          agent_id?: string | null
          created_at?: string | null
          decided_at?: string | null
          decided_by?: string | null
          decision_notes?: string | null
          description?: string | null
          id?: string
          metadata?: Json | null
          rejection_reason?: string | null
          routine_id?: string | null
          run_id?: string | null
          status?: string
          target_action?: string | null
          target_app?: string | null
          task_id?: string | null
          team_id?: string
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "st_approvals_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "st_agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "st_approvals_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "st_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "st_approvals_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "st_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      st_autonomy_state: {
        Row: {
          created_at: string
          id: string
          last_tick_at: string | null
          lease_token: string | null
          lease_until: string | null
          pause_reason: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          last_tick_at?: string | null
          lease_token?: string | null
          lease_until?: string | null
          pause_reason?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          last_tick_at?: string | null
          lease_token?: string | null
          lease_until?: string | null
          pause_reason?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      st_custom_departments: {
        Row: {
          blurb: string | null
          created_at: string | null
          default_team: string | null
          icon: string | null
          id: string
          key: string | null
          label: string | null
          name: string
          team_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          blurb?: string | null
          created_at?: string | null
          default_team?: string | null
          icon?: string | null
          id?: string
          key?: string | null
          label?: string | null
          name: string
          team_id: string
          user_id: string
        }
        Update: {
          blurb?: string | null
          created_at?: string | null
          default_team?: string | null
          icon?: string | null
          id?: string
          key?: string | null
          label?: string | null
          name?: string
          team_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "st_custom_departments_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "st_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      st_department_modules: {
        Row: {
          created_at: string | null
          department: string | null
          enabled: boolean
          id: string
          module_key: string
          modules: string[] | null
          team_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          department?: string | null
          enabled?: boolean
          id?: string
          module_key: string
          modules?: string[] | null
          team_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          department?: string | null
          enabled?: boolean
          id?: string
          module_key?: string
          modules?: string[] | null
          team_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "st_department_modules_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "st_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      st_missions: {
        Row: {
          agent_id: string | null
          created_at: string | null
          description: string | null
          id: string
          objective: string | null
          status: string
          summary: string | null
          team_id: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          objective?: string | null
          status?: string
          summary?: string | null
          team_id: string
          title: string
          user_id: string
        }
        Update: {
          agent_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          objective?: string | null
          status?: string
          summary?: string | null
          team_id?: string
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "st_missions_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "st_agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "st_missions_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "st_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      st_notifications: {
        Row: {
          action_url: string | null
          agent_id: string | null
          created_at: string | null
          id: string
          is_read: boolean
          level: string | null
          link: string | null
          message: string
          metadata: Json | null
          routine_id: string | null
          run_id: string | null
          status: string | null
          team_id: string
          title: string
          type: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_url?: string | null
          agent_id?: string | null
          created_at?: string | null
          id?: string
          is_read?: boolean
          level?: string | null
          link?: string | null
          message: string
          metadata?: Json | null
          routine_id?: string | null
          run_id?: string | null
          status?: string | null
          team_id: string
          title: string
          type?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          action_url?: string | null
          agent_id?: string | null
          created_at?: string | null
          id?: string
          is_read?: boolean
          level?: string | null
          link?: string | null
          message?: string
          metadata?: Json | null
          routine_id?: string | null
          run_id?: string | null
          status?: string | null
          team_id?: string
          title?: string
          type?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "st_notifications_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "st_agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "st_notifications_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "st_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      st_routine_runs: {
        Row: {
          actions_taken: Json | null
          agent_id: string | null
          completed_at: string | null
          configuration_snapshot: NonNullable<Json>
          duration_ms: number | null
          error: string | null
          error_message: string | null
          finished_at: string | null
          id: string
          output: string | null
          routine_id: string
          scheduled_for: string | null
          shared_context: NonNullable<Json>
          started_at: string
          status: string
          step_runs: NonNullable<Json>
          summary: string | null
          task_id: string | null
          team_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actions_taken?: Json | null
          agent_id?: string | null
          completed_at?: string | null
          configuration_snapshot?: NonNullable<Json>
          duration_ms?: number | null
          error?: string | null
          error_message?: string | null
          finished_at?: string | null
          id?: string
          output?: string | null
          routine_id: string
          scheduled_for?: string | null
          shared_context?: NonNullable<Json>
          started_at?: string
          status?: string
          step_runs?: NonNullable<Json>
          summary?: string | null
          task_id?: string | null
          team_id: string
          user_id: string
        }
        Update: {
          actions_taken?: Json | null
          agent_id?: string | null
          completed_at?: string | null
          configuration_snapshot?: NonNullable<Json>
          duration_ms?: number | null
          error?: string | null
          error_message?: string | null
          finished_at?: string | null
          id?: string
          output?: string | null
          routine_id?: string
          scheduled_for?: string | null
          shared_context?: NonNullable<Json>
          started_at?: string
          status?: string
          step_runs?: NonNullable<Json>
          summary?: string | null
          task_id?: string | null
          team_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "st_routine_runs_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "st_agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "st_routine_runs_routine_id_fkey"
            columns: ["routine_id"]
            isOneToOne: false
            referencedRelation: "st_routines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "st_routine_runs_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "st_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "st_routine_runs_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "st_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      st_routines: {
        Row: {
          agent_id: string | null
          autonomy_level: string | null
          configuration: NonNullable<Json>
          consecutive_failures: number | null
          created_at: string | null
          cron_expression: string
          days_of_week: Json | null
          enabled: boolean | null
          frequency: string | null
          id: string
          instructions: string | null
          is_active: boolean
          last_run_at: string | null
          name: string
          next_run_at: string | null
          pause_reason: string | null
          team_id: string
          time_utc: string | null
          title: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          autonomy_level?: string | null
          configuration?: NonNullable<Json>
          consecutive_failures?: number | null
          created_at?: string | null
          cron_expression: string
          days_of_week?: Json | null
          enabled?: boolean | null
          frequency?: string | null
          id?: string
          instructions?: string | null
          is_active?: boolean
          last_run_at?: string | null
          name: string
          next_run_at?: string | null
          pause_reason?: string | null
          team_id: string
          time_utc?: string | null
          title?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          agent_id?: string | null
          autonomy_level?: string | null
          configuration?: NonNullable<Json>
          consecutive_failures?: number | null
          created_at?: string | null
          cron_expression?: string
          days_of_week?: Json | null
          enabled?: boolean | null
          frequency?: string | null
          id?: string
          instructions?: string | null
          is_active?: boolean
          last_run_at?: string | null
          name?: string
          next_run_at?: string | null
          pause_reason?: string | null
          team_id?: string
          time_utc?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "st_routines_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "st_agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "st_routines_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "st_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      st_tasks: {
        Row: {
          agent_id: string | null
          brief: string | null
          created_at: string | null
          description: string | null
          id: string
          mission_id: string | null
          priority: string
          result: string | null
          status: string
          team_id: string
          title: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          brief?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          mission_id?: string | null
          priority?: string
          result?: string | null
          status?: string
          team_id: string
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          agent_id?: string | null
          brief?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          mission_id?: string | null
          priority?: string
          result?: string | null
          status?: string
          team_id?: string
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "st_tasks_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "st_agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "st_tasks_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "st_missions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "st_tasks_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "st_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      st_teams: {
        Row: {
          created_at: string | null
          department: string | null
          description: string | null
          id: string
          mission: string | null
          name: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          department?: string | null
          description?: string | null
          id?: string
          mission?: string | null
          name: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          department?: string | null
          description?: string | null
          id?: string
          mission?: string | null
          name?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      sv_audit_log: {
        Row: {
          created_at: string | null
          details: Json | null
          document_id: string | null
          event: string
          id: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          details?: Json | null
          document_id?: string | null
          event: string
          id?: number
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          details?: Json | null
          document_id?: string | null
          event?: string
          id?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sv_audit_log_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "sv_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      sv_contacts: {
        Row: {
          address: string | null
          city: string | null
          company: string | null
          country: string | null
          created_at: string | null
          email: string | null
          first_name: string | null
          id: string
          kind: string | null
          last_name: string | null
          notes: string | null
          organization_id: string | null
          phone: string | null
          siret: string | null
          tags: string | null
          user_id: string | null
          vat_number: string | null
          zip: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          company?: string | null
          country?: string | null
          created_at?: string | null
          email?: string | null
          first_name?: string | null
          id?: string
          kind?: string | null
          last_name?: string | null
          notes?: string | null
          organization_id?: string | null
          phone?: string | null
          siret?: string | null
          tags?: string | null
          user_id?: string | null
          vat_number?: string | null
          zip?: string | null
        }
        Update: {
          address?: string | null
          city?: string | null
          company?: string | null
          country?: string | null
          created_at?: string | null
          email?: string | null
          first_name?: string | null
          id?: string
          kind?: string | null
          last_name?: string | null
          notes?: string | null
          organization_id?: string | null
          phone?: string | null
          siret?: string | null
          tags?: string | null
          user_id?: string | null
          vat_number?: string | null
          zip?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sv_contacts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      sv_doc_counters: {
        Row: {
          organization_id: string | null
          type: string
          user_id: string
          value: number | null
          year: number
        }
        ComputedFields: never
        Insert: {
          organization_id?: string | null
          type: string
          user_id: string
          value?: number | null
          year: number
        }
        Update: {
          organization_id?: string | null
          type?: string
          user_id?: string
          value?: number | null
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "sv_doc_counters_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      sv_documents: {
        Row: {
          accounting_entry_id: string | null
          client: Json | null
          contact_id: string | null
          created_at: string | null
          credited_id: string | null
          due_date: string | null
          finalized_at: string | null
          global_discount: number | null
          hash: string | null
          history: Json | null
          id: string
          intro: string | null
          issue_date: string | null
          items: Json | null
          notes: string | null
          number: string | null
          organization_id: string | null
          parent_id: string | null
          provider_signature: Json | null
          root_id: string | null
          service_date: string | null
          sign_token: string | null
          signature: Json | null
          status: string | null
          sv_doc_fingerprint: string | null
          terms: string | null
          title: string | null
          total_ht: number | null
          total_ttc: number | null
          total_vat: number | null
          type: string
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          accounting_entry_id?: string | null
          client?: Json | null
          contact_id?: string | null
          created_at?: string | null
          credited_id?: string | null
          due_date?: string | null
          finalized_at?: string | null
          global_discount?: number | null
          hash?: string | null
          history?: Json | null
          id?: string
          intro?: string | null
          issue_date?: string | null
          items?: Json | null
          notes?: string | null
          number?: string | null
          organization_id?: string | null
          parent_id?: string | null
          provider_signature?: Json | null
          root_id?: string | null
          service_date?: string | null
          sign_token?: string | null
          signature?: Json | null
          status?: string | null
          sv_doc_fingerprint?: string | null
          terms?: string | null
          title?: string | null
          total_ht?: number | null
          total_ttc?: number | null
          total_vat?: number | null
          type: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          accounting_entry_id?: string | null
          client?: Json | null
          contact_id?: string | null
          created_at?: string | null
          credited_id?: string | null
          due_date?: string | null
          finalized_at?: string | null
          global_discount?: number | null
          hash?: string | null
          history?: Json | null
          id?: string
          intro?: string | null
          issue_date?: string | null
          items?: Json | null
          notes?: string | null
          number?: string | null
          organization_id?: string | null
          parent_id?: string | null
          provider_signature?: Json | null
          root_id?: string | null
          service_date?: string | null
          sign_token?: string | null
          signature?: Json | null
          status?: string | null
          sv_doc_fingerprint?: string | null
          terms?: string | null
          title?: string | null
          total_ht?: number | null
          total_ttc?: number | null
          total_vat?: number | null
          type?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sv_documents_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "sv_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sv_documents_credited_id_fkey"
            columns: ["credited_id"]
            isOneToOne: false
            referencedRelation: "sv_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sv_documents_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sv_documents_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "sv_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sv_documents_root_id_fkey"
            columns: ["root_id"]
            isOneToOne: false
            referencedRelation: "sv_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      sv_payments: {
        Row: {
          amount: number
          created_at: string | null
          document_id: string
          id: string
          organization_id: string | null
          payment_date: string | null
          payment_method: string | null
          reference: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string | null
          document_id: string
          id?: string
          organization_id?: string | null
          payment_date?: string | null
          payment_method?: string | null
          reference?: string | null
          user_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string | null
          document_id?: string
          id?: string
          organization_id?: string | null
          payment_date?: string | null
          payment_method?: string | null
          reference?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sv_payments_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "sv_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sv_payments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      sv_services: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          duration: string | null
          id: string
          name: string
          organization_id: string | null
          unit: string | null
          unit_price: number | null
          user_id: string | null
          vat_rate: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          duration?: string | null
          id?: string
          name: string
          organization_id?: string | null
          unit?: string | null
          unit_price?: number | null
          user_id?: string | null
          vat_rate?: number | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          duration?: string | null
          id?: string
          name?: string
          organization_id?: string | null
          unit?: string | null
          unit_price?: number | null
          user_id?: string | null
          vat_rate?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "sv_services_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      sv_settings: {
        Row: {
          data: Json | null
          organization_id: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          data?: Json | null
          organization_id?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          data?: Json | null
          organization_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sv_settings_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      sygn_audit_events: {
        Row: {
          created_at: string | null
          document_hash: string | null
          document_id: string
          event: string
          geolocation: Json | null
          id: string
          ip_address: string | null
          owner_id: string
          recipient_id: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          document_hash?: string | null
          document_id: string
          event: string
          geolocation?: Json | null
          id?: string
          ip_address?: string | null
          owner_id: string
          recipient_id?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string | null
          document_hash?: string | null
          document_id?: string
          event?: string
          geolocation?: Json | null
          id?: string
          ip_address?: string | null
          owner_id?: string
          recipient_id?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sygn_audit_events_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "sygn_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sygn_audit_events_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "sygn_recipients"
            referencedColumns: ["id"]
          },
        ]
      }
      sygn_clients: {
        Row: {
          created_at: string | null
          email: string
          id: string
          name: string
          owner_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email: string
          id?: string
          name: string
          owner_id: string
        }
        Update: {
          created_at?: string | null
          email?: string
          id?: string
          name?: string
          owner_id?: string
        }
        Relationships: []
      }
      sygn_document_templates: {
        Row: {
          content: NonNullable<Json>
          created_at: string | null
          description: string | null
          id: string
          is_template: boolean
          owner_id: string
          theme: NonNullable<Json>
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          created_at?: string | null
          description?: string | null
          id?: string
          is_template?: boolean
          owner_id: string
          theme?: NonNullable<Json>
          title: string
          updated_at?: string | null
        }
        Update: {
          content?: NonNullable<Json>
          created_at?: string | null
          description?: string | null
          id?: string
          is_template?: boolean
          owner_id?: string
          theme?: NonNullable<Json>
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      sygn_documents: {
        Row: {
          created_at: string | null
          fields: NonNullable<Json>
          id: string
          original_hash: string
          owner_id: string
          page_count: number
          status: string
          storage_path: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          fields?: NonNullable<Json>
          id?: string
          original_hash: string
          owner_id: string
          page_count?: number
          status?: string
          storage_path: string
          title: string
        }
        Update: {
          created_at?: string | null
          fields?: NonNullable<Json>
          id?: string
          original_hash?: string
          owner_id?: string
          page_count?: number
          status?: string
          storage_path?: string
          title?: string
        }
        Relationships: []
      }
      sygn_recipients: {
        Row: {
          document_id: string
          email: string
          expires_at: string
          field_values: Json | null
          geolocation: Json | null
          id: string
          ip_address: string | null
          name: string
          owner_id: string
          signature_name: string | null
          signed_at: string | null
          signer_index: number
          token_hash: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          document_id: string
          email: string
          expires_at: string
          field_values?: Json | null
          geolocation?: Json | null
          id?: string
          ip_address?: string | null
          name: string
          owner_id: string
          signature_name?: string | null
          signed_at?: string | null
          signer_index?: number
          token_hash: string
          user_agent?: string | null
        }
        Update: {
          document_id?: string
          email?: string
          expires_at?: string
          field_values?: Json | null
          geolocation?: Json | null
          id?: string
          ip_address?: string | null
          name?: string
          owner_id?: string
          signature_name?: string | null
          signed_at?: string | null
          signer_index?: number
          token_hash?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sygn_recipients_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "sygn_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      template_assets: {
        Row: {
          created_at: string | null
          id: string
          kind: string
          metadata: Json | null
          model: string | null
          prompt: string
          public_url: string | null
          storage_path: string
          template_id: string
          url: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          kind: string
          metadata?: Json | null
          model?: string | null
          prompt: string
          public_url?: string | null
          storage_path: string
          template_id: string
          url: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          kind?: string
          metadata?: Json | null
          model?: string | null
          prompt?: string
          public_url?: string | null
          storage_path?: string
          template_id?: string
          url?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "template_assets_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "templates"
            referencedColumns: ["id"]
          },
        ]
      }
      template_revisions: {
        Row: {
          created_at: string | null
          design: NonNullable<Json>
          html: string
          id: string
          instruction: string | null
          template_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          design?: NonNullable<Json>
          html: string
          id?: string
          instruction?: string | null
          template_id: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          design?: NonNullable<Json>
          html?: string
          id?: string
          instruction?: string | null
          template_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "template_revisions_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "templates"
            referencedColumns: ["id"]
          },
        ]
      }
      templates: {
        Row: {
          created_at: string | null
          description: string | null
          design: NonNullable<Json>
          html: string
          id: string
          name: string
          prompt: string | null
          status: string
          step: string | null
          tags: string[] | null
          thumbnail_url: string | null
          updated_at: string | null
          user_id: string | null
          validated: boolean | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          design?: NonNullable<Json>
          html: string
          id?: string
          name: string
          prompt?: string | null
          status?: string
          step?: string | null
          tags?: string[] | null
          thumbnail_url?: string | null
          updated_at?: string | null
          user_id?: string | null
          validated?: boolean | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          design?: NonNullable<Json>
          html?: string
          id?: string
          name?: string
          prompt?: string | null
          status?: string
          step?: string | null
          tags?: string[] | null
          thumbnail_url?: string | null
          updated_at?: string | null
          user_id?: string | null
          validated?: boolean | null
        }
        Relationships: []
      }
      tep_agents: {
        Row: {
          avatar: string | null
          avatar_url: string | null
          color: string | null
          created_at: string
          department: string
          description: string | null
          emoji: string | null
          id: string
          instructions: string | null
          is_chief: boolean | null
          is_favorite: boolean
          model: string | null
          name: string
          pos_x: number | null
          pos_y: number | null
          project_id: string | null
          role: string
          skills: string[]
          status: string | null
          system_prompt: string | null
          team_id: string | null
          temperature: number | null
          tone: string | null
          tools: string[]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar?: string | null
          avatar_url?: string | null
          color?: string | null
          created_at?: string
          department: string
          description?: string | null
          emoji?: string | null
          id?: string
          instructions?: string | null
          is_chief?: boolean | null
          is_favorite?: boolean
          model?: string | null
          name: string
          pos_x?: number | null
          pos_y?: number | null
          project_id?: string | null
          role: string
          skills?: string[]
          status?: string | null
          system_prompt?: string | null
          team_id?: string | null
          temperature?: number | null
          tone?: string | null
          tools?: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar?: string | null
          avatar_url?: string | null
          color?: string | null
          created_at?: string
          department?: string
          description?: string | null
          emoji?: string | null
          id?: string
          instructions?: string | null
          is_chief?: boolean | null
          is_favorite?: boolean
          model?: string | null
          name?: string
          pos_x?: number | null
          pos_y?: number | null
          project_id?: string | null
          role?: string
          skills?: string[]
          status?: string | null
          system_prompt?: string | null
          team_id?: string | null
          temperature?: number | null
          tone?: string | null
          tools?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tep_agents_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "tep_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      tep_board_items: {
        Row: {
          agent_id: string | null
          ai_context: string | null
          ai_generated: boolean
          ai_result: string | null
          board_id: string
          color: string | null
          content: string | null
          created_at: string
          done: boolean | null
          due_at: string | null
          due_date: string | null
          end_at: string | null
          google_event_id: string | null
          google_task_id: string | null
          h: number | null
          id: string
          item_type: string
          kind: string | null
          mail_sent_at: string | null
          mail_subject: string | null
          mail_to: string | null
          metadata: NonNullable<Json>
          priority: string
          project_id: string | null
          status: string
          tags: string[]
          title: string
          updated_at: string
          user_id: string
          voice_note_url: string | null
          w: number | null
          x: number | null
          y: number | null
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          ai_context?: string | null
          ai_generated?: boolean
          ai_result?: string | null
          board_id: string
          color?: string | null
          content?: string | null
          created_at?: string
          done?: boolean | null
          due_at?: string | null
          due_date?: string | null
          end_at?: string | null
          google_event_id?: string | null
          google_task_id?: string | null
          h?: number | null
          id?: string
          item_type: string
          kind?: string | null
          mail_sent_at?: string | null
          mail_subject?: string | null
          mail_to?: string | null
          metadata?: NonNullable<Json>
          priority: string
          project_id?: string | null
          status: string
          tags?: string[]
          title: string
          updated_at?: string
          user_id: string
          voice_note_url?: string | null
          w?: number | null
          x?: number | null
          y?: number | null
        }
        Update: {
          agent_id?: string | null
          ai_context?: string | null
          ai_generated?: boolean
          ai_result?: string | null
          board_id?: string
          color?: string | null
          content?: string | null
          created_at?: string
          done?: boolean | null
          due_at?: string | null
          due_date?: string | null
          end_at?: string | null
          google_event_id?: string | null
          google_task_id?: string | null
          h?: number | null
          id?: string
          item_type?: string
          kind?: string | null
          mail_sent_at?: string | null
          mail_subject?: string | null
          mail_to?: string | null
          metadata?: NonNullable<Json>
          priority?: string
          project_id?: string | null
          status?: string
          tags?: string[]
          title?: string
          updated_at?: string
          user_id?: string
          voice_note_url?: string | null
          w?: number | null
          x?: number | null
          y?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "tep_board_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "tep_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      tep_boards: {
        Row: {
          color: string | null
          created_at: string
          description: string | null
          icon: string | null
          id: string
          name: string
          problem: string | null
          progress: number | null
          project_id: string | null
          title: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          name: string
          problem?: string | null
          progress?: number | null
          project_id?: string | null
          title?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          color?: string | null
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
          problem?: string | null
          progress?: number | null
          project_id?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tep_boards_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "tep_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      tep_brands: {
        Row: {
          audience: string | null
          color_palette: string[]
          created_at: string
          description: string | null
          font: string | null
          hashtags: string[] | null
          id: string
          logo_url: string | null
          mission: string | null
          name: string
          pillars: string[] | null
          primary_color: string | null
          project_id: string | null
          secondary_color: string | null
          tone: string | null
          updated_at: string
          user_id: string
          values: string[]
          voice_guidelines: string | null
        }
        ComputedFields: never
        Insert: {
          audience?: string | null
          color_palette?: string[]
          created_at?: string
          description?: string | null
          font?: string | null
          hashtags?: string[] | null
          id?: string
          logo_url?: string | null
          mission?: string | null
          name: string
          pillars?: string[] | null
          primary_color?: string | null
          project_id?: string | null
          secondary_color?: string | null
          tone?: string | null
          updated_at?: string
          user_id: string
          values?: string[]
          voice_guidelines?: string | null
        }
        Update: {
          audience?: string | null
          color_palette?: string[]
          created_at?: string
          description?: string | null
          font?: string | null
          hashtags?: string[] | null
          id?: string
          logo_url?: string | null
          mission?: string | null
          name?: string
          pillars?: string[] | null
          primary_color?: string | null
          project_id?: string | null
          secondary_color?: string | null
          tone?: string | null
          updated_at?: string
          user_id?: string
          values?: string[]
          voice_guidelines?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tep_brands_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "tep_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      tep_bubbles: {
        Row: {
          board_id: string
          color: string
          content: string | null
          created_at: string
          done: boolean | null
          id: string
          kind: string | null
          label: string
          mission: string | null
          objective: string | null
          pos_x: number
          pos_y: number
          size: number
          status: string | null
          title: string | null
          type: string
          updated_at: string
          user_id: string
          width: number | null
          x: number | null
          y: number | null
          z_index: number
        }
        ComputedFields: never
        Insert: {
          board_id: string
          color: string
          content?: string | null
          created_at?: string
          done?: boolean | null
          id?: string
          kind?: string | null
          label: string
          mission?: string | null
          objective?: string | null
          pos_x?: number
          pos_y?: number
          size?: number
          status?: string | null
          title?: string | null
          type: string
          updated_at?: string
          user_id: string
          width?: number | null
          x?: number | null
          y?: number | null
          z_index?: number
        }
        Update: {
          board_id?: string
          color?: string
          content?: string | null
          created_at?: string
          done?: boolean | null
          id?: string
          kind?: string | null
          label?: string
          mission?: string | null
          objective?: string | null
          pos_x?: number
          pos_y?: number
          size?: number
          status?: string | null
          title?: string | null
          type?: string
          updated_at?: string
          user_id?: string
          width?: number | null
          x?: number | null
          y?: number | null
          z_index?: number
        }
        Relationships: [
          {
            foreignKeyName: "tep_bubbles_board_id_fkey"
            columns: ["board_id"]
            isOneToOne: false
            referencedRelation: "tep_boards"
            referencedColumns: ["id"]
          },
        ]
      }
      tep_cards: {
        Row: {
          assigned_to: string | null
          body: string | null
          color: string | null
          column_id: string
          content: string | null
          created_at: string
          data: Json | null
          description: string | null
          due_date: string | null
          h: number | null
          id: string
          metadata: Json | null
          parent_id: string | null
          position: number
          priority: string
          project_id: string | null
          tags: string[]
          title: string
          type: string | null
          updated_at: string | null
          user_id: string
          w: number | null
          x: number | null
          y: number | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          body?: string | null
          color?: string | null
          column_id: string
          content?: string | null
          created_at?: string
          data?: Json | null
          description?: string | null
          due_date?: string | null
          h?: number | null
          id?: string
          metadata?: Json | null
          parent_id?: string | null
          position?: number
          priority: string
          project_id?: string | null
          tags?: string[]
          title: string
          type?: string | null
          updated_at?: string | null
          user_id: string
          w?: number | null
          x?: number | null
          y?: number | null
        }
        Update: {
          assigned_to?: string | null
          body?: string | null
          color?: string | null
          column_id?: string
          content?: string | null
          created_at?: string
          data?: Json | null
          description?: string | null
          due_date?: string | null
          h?: number | null
          id?: string
          metadata?: Json | null
          parent_id?: string | null
          position?: number
          priority?: string
          project_id?: string | null
          tags?: string[]
          title?: string
          type?: string | null
          updated_at?: string | null
          user_id?: string
          w?: number | null
          x?: number | null
          y?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "tep_cards_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "tep_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      tep_content_boards: {
        Row: {
          color: string | null
          created_at: string
          description: string | null
          id: string
          name: string
          project_id: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          description?: string | null
          id?: string
          name: string
          project_id?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          color?: string | null
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          project_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tep_content_boards_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "tep_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      tep_content_notes: {
        Row: {
          agent_id: string | null
          ai_context: string | null
          ai_generated: boolean
          board_id: string
          body: string | null
          caption: string | null
          color: string | null
          content: string | null
          created_at: string
          data: Json | null
          due_date: string | null
          google_event_id: string | null
          google_task_id: string | null
          hashtags: string[] | null
          height: number | null
          id: string
          image_url: string | null
          item_type: string
          kind: string | null
          metadata: NonNullable<Json>
          network: string | null
          priority: string
          scheduled_at: string | null
          status: string
          tags: string[]
          title: string
          updated_at: string
          user_id: string
          voice_note_url: string | null
          width: number | null
          x: number | null
          y: number | null
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          ai_context?: string | null
          ai_generated?: boolean
          board_id: string
          body?: string | null
          caption?: string | null
          color?: string | null
          content?: string | null
          created_at?: string
          data?: Json | null
          due_date?: string | null
          google_event_id?: string | null
          google_task_id?: string | null
          hashtags?: string[] | null
          height?: number | null
          id?: string
          image_url?: string | null
          item_type: string
          kind?: string | null
          metadata?: NonNullable<Json>
          network?: string | null
          priority: string
          scheduled_at?: string | null
          status: string
          tags?: string[]
          title: string
          updated_at?: string
          user_id: string
          voice_note_url?: string | null
          width?: number | null
          x?: number | null
          y?: number | null
        }
        Update: {
          agent_id?: string | null
          ai_context?: string | null
          ai_generated?: boolean
          board_id?: string
          body?: string | null
          caption?: string | null
          color?: string | null
          content?: string | null
          created_at?: string
          data?: Json | null
          due_date?: string | null
          google_event_id?: string | null
          google_task_id?: string | null
          hashtags?: string[] | null
          height?: number | null
          id?: string
          image_url?: string | null
          item_type?: string
          kind?: string | null
          metadata?: NonNullable<Json>
          network?: string | null
          priority?: string
          scheduled_at?: string | null
          status?: string
          tags?: string[]
          title?: string
          updated_at?: string
          user_id?: string
          voice_note_url?: string | null
          width?: number | null
          x?: number | null
          y?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "tep_content_notes_board_id_fkey"
            columns: ["board_id"]
            isOneToOne: false
            referencedRelation: "tep_content_boards"
            referencedColumns: ["id"]
          },
        ]
      }
      tep_custom_departments: {
        Row: {
          blurb: string | null
          color: string | null
          created_at: string
          default_team: string | null
          description: string | null
          icon: string | null
          id: string
          key: string | null
          label: string | null
          name: string
          project_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          blurb?: string | null
          color?: string | null
          created_at?: string
          default_team?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          key?: string | null
          label?: string | null
          name: string
          project_id?: string | null
          user_id: string
        }
        Update: {
          blurb?: string | null
          color?: string | null
          created_at?: string
          default_team?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          key?: string | null
          label?: string | null
          name?: string
          project_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tep_custom_departments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "tep_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      tep_department_modules: {
        Row: {
          created_at: string
          department: string
          id: string
          is_enabled: boolean
          module_id: string
          modules: string[] | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          department: string
          id?: string
          is_enabled?: boolean
          module_id: string
          modules?: string[] | null
          user_id: string
        }
        Update: {
          created_at?: string
          department?: string
          id?: string
          is_enabled?: boolean
          module_id?: string
          modules?: string[] | null
          user_id?: string
        }
        Relationships: []
      }
      tep_google_connections: {
        Row: {
          created_at: string
          google_email: string | null
          refresh_token: string
          scope: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          google_email?: string | null
          refresh_token: string
          scope: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          google_email?: string | null
          refresh_token?: string
          scope?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      tep_google_oauth_states: {
        Row: {
          created_at: string
          state: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          state: string
          user_id: string
        }
        Update: {
          created_at?: string
          state?: string
          user_id?: string
        }
        Relationships: []
      }
      tep_links: {
        Row: {
          created_at: string
          description: string | null
          icon: string | null
          id: string
          label: string | null
          project_id: string | null
          source_id: string | null
          target_id: string | null
          title: string
          url: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          label?: string | null
          project_id?: string | null
          source_id?: string | null
          target_id?: string | null
          title: string
          url: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          label?: string | null
          project_id?: string | null
          source_id?: string | null
          target_id?: string | null
          title?: string
          url?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tep_links_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "tep_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      tep_missions: {
        Row: {
          created_at: string
          description: string | null
          id: string
          objective: string
          status: string
          summary: string | null
          team_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          objective: string
          status: string
          summary?: string | null
          team_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          objective?: string
          status?: string
          summary?: string | null
          team_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tep_missions_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "tep_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      tep_notes: {
        Row: {
          agent_id: string | null
          ai_context: string | null
          ai_generated: boolean
          color: string | null
          content: string | null
          created_at: string
          data: Json | null
          due_date: string | null
          google_event_id: string | null
          google_task_id: string | null
          h: number | null
          id: string
          item_type: string
          metadata: NonNullable<Json>
          parent_id: string | null
          priority: string
          project_id: string | null
          status: string
          tags: string[]
          title: string
          type: string | null
          updated_at: string
          user_id: string
          voice_note_url: string | null
          w: number | null
          x: number | null
          y: number | null
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          ai_context?: string | null
          ai_generated?: boolean
          color?: string | null
          content?: string | null
          created_at?: string
          data?: Json | null
          due_date?: string | null
          google_event_id?: string | null
          google_task_id?: string | null
          h?: number | null
          id?: string
          item_type: string
          metadata?: NonNullable<Json>
          parent_id?: string | null
          priority: string
          project_id?: string | null
          status: string
          tags?: string[]
          title: string
          type?: string | null
          updated_at?: string
          user_id: string
          voice_note_url?: string | null
          w?: number | null
          x?: number | null
          y?: number | null
        }
        Update: {
          agent_id?: string | null
          ai_context?: string | null
          ai_generated?: boolean
          color?: string | null
          content?: string | null
          created_at?: string
          data?: Json | null
          due_date?: string | null
          google_event_id?: string | null
          google_task_id?: string | null
          h?: number | null
          id?: string
          item_type?: string
          metadata?: NonNullable<Json>
          parent_id?: string | null
          priority?: string
          project_id?: string | null
          status?: string
          tags?: string[]
          title?: string
          type?: string | null
          updated_at?: string
          user_id?: string
          voice_note_url?: string | null
          w?: number | null
          x?: number | null
          y?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "tep_notes_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "tep_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      tep_odoo_connections: {
        Row: {
          api_key: string | null
          company_id: string | null
          connected: boolean | null
          created_at: string
          database: string | null
          database_name: string
          id: string
          server_url: string
          status: string
          uid: number | null
          updated_at: string
          url: string | null
          user_id: string
          username: string
        }
        ComputedFields: never
        Insert: {
          api_key?: string | null
          company_id?: string | null
          connected?: boolean | null
          created_at?: string
          database?: string | null
          database_name: string
          id?: string
          server_url: string
          status: string
          uid?: number | null
          updated_at?: string
          url?: string | null
          user_id: string
          username: string
        }
        Update: {
          api_key?: string | null
          company_id?: string | null
          connected?: boolean | null
          created_at?: string
          database?: string | null
          database_name?: string
          id?: string
          server_url?: string
          status?: string
          uid?: number | null
          updated_at?: string
          url?: string | null
          user_id?: string
          username?: string
        }
        Relationships: []
      }
      tep_planning_google_connections: {
        Row: {
          access_token_ciphertext: string | null
          access_token_expires_at: string | null
          created_at: string
          google_email: string | null
          refresh_token_ciphertext: string
          scopes: string
          tasklist_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token_ciphertext?: string | null
          access_token_expires_at?: string | null
          created_at?: string
          google_email?: string | null
          refresh_token_ciphertext: string
          scopes: string
          tasklist_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token_ciphertext?: string | null
          access_token_expires_at?: string | null
          created_at?: string
          google_email?: string | null
          refresh_token_ciphertext?: string
          scopes?: string
          tasklist_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      tep_planning_google_oauth_states: {
        Row: {
          created_at: string
          redirect_uri: string
          state: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          redirect_uri: string
          state: string
          user_id: string
        }
        Update: {
          created_at?: string
          redirect_uri?: string
          state?: string
          user_id?: string
        }
        Relationships: []
      }
      tep_projects: {
        Row: {
          board_type: string | null
          color: string | null
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          parent_board_id: string | null
          ref_id: string | null
          title: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          board_type?: string | null
          color?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          parent_board_id?: string | null
          ref_id?: string | null
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          board_type?: string | null
          color?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          parent_board_id?: string | null
          ref_id?: string | null
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      tep_sketch_boards: {
        Row: {
          color: string | null
          created_at: string
          description: string | null
          elements: Json | null
          id: string
          name: string
          notes: string | null
          title: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          description?: string | null
          elements?: Json | null
          id?: string
          name: string
          notes?: string | null
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          color?: string | null
          created_at?: string
          description?: string | null
          elements?: Json | null
          id?: string
          name?: string
          notes?: string | null
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      tep_stickies: {
        Row: {
          agent_id: string | null
          ai_context: string | null
          ai_generated: boolean
          color: string | null
          content: string | null
          created_at: string
          day: string | null
          done: boolean | null
          due_date: string | null
          duration_min: number | null
          email_sent: boolean | null
          email_to: string | null
          google_event_id: string | null
          google_id: string | null
          google_list_id: string | null
          google_task_id: string | null
          id: string
          item_type: string
          kind: string | null
          metadata: NonNullable<Json>
          priority: string
          project_id: string | null
          start_time: string | null
          status: string
          synced_at: string | null
          tags: string[]
          title: string
          updated_at: string
          user_id: string
          voice_note_url: string | null
          x: number | null
          y: number | null
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          ai_context?: string | null
          ai_generated?: boolean
          color?: string | null
          content?: string | null
          created_at?: string
          day?: string | null
          done?: boolean | null
          due_date?: string | null
          duration_min?: number | null
          email_sent?: boolean | null
          email_to?: string | null
          google_event_id?: string | null
          google_id?: string | null
          google_list_id?: string | null
          google_task_id?: string | null
          id?: string
          item_type: string
          kind?: string | null
          metadata?: NonNullable<Json>
          priority: string
          project_id?: string | null
          start_time?: string | null
          status: string
          synced_at?: string | null
          tags?: string[]
          title: string
          updated_at?: string
          user_id: string
          voice_note_url?: string | null
          x?: number | null
          y?: number | null
        }
        Update: {
          agent_id?: string | null
          ai_context?: string | null
          ai_generated?: boolean
          color?: string | null
          content?: string | null
          created_at?: string
          day?: string | null
          done?: boolean | null
          due_date?: string | null
          duration_min?: number | null
          email_sent?: boolean | null
          email_to?: string | null
          google_event_id?: string | null
          google_id?: string | null
          google_list_id?: string | null
          google_task_id?: string | null
          id?: string
          item_type?: string
          kind?: string | null
          metadata?: NonNullable<Json>
          priority?: string
          project_id?: string | null
          start_time?: string | null
          status?: string
          synced_at?: string | null
          tags?: string[]
          title?: string
          updated_at?: string
          user_id?: string
          voice_note_url?: string | null
          x?: number | null
          y?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "tep_stickies_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "tep_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      tep_tasks: {
        Row: {
          agent_id: string
          assigned_to: string | null
          brief: string | null
          created_at: string
          department: string | null
          id: string
          mission_id: string
          priority: string
          result: string | null
          status: string
          team_id: string | null
          title: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          assigned_to?: string | null
          brief?: string | null
          created_at?: string
          department?: string | null
          id?: string
          mission_id: string
          priority: string
          result?: string | null
          status: string
          team_id?: string | null
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          agent_id?: string
          assigned_to?: string | null
          brief?: string | null
          created_at?: string
          department?: string | null
          id?: string
          mission_id?: string
          priority?: string
          result?: string | null
          status?: string
          team_id?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tep_tasks_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "tep_agents"
            referencedColumns: ["id"]
          },
        ]
      }
      tep_teams: {
        Row: {
          created_at: string
          department: string
          id: string
          mission: string | null
          name: string
          project_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          department: string
          id?: string
          mission?: string | null
          name: string
          project_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          department?: string
          id?: string
          mission?: string | null
          name?: string
          project_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tep_teams_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "tep_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      tep_user_settings: {
        Row: {
          ai_model: string
          board_theme: string
          created_at: string
          default_calendar_id: string
          default_tasklist_id: string | null
          display_name: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_model: string
          board_theme: string
          created_at?: string
          default_calendar_id: string
          default_tasklist_id?: string | null
          display_name?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_model?: string
          board_theme?: string
          created_at?: string
          default_calendar_id?: string
          default_tasklist_id?: string | null
          display_name?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ui_preferences: {
        Row: {
          background_opacity: number
          background_url: string | null
          created_at: string
          sidebar_collapsed: boolean
          timezone: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          background_opacity?: number
          background_url?: string | null
          created_at?: string
          sidebar_collapsed?: boolean
          timezone?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          background_opacity?: number
          background_url?: string | null
          created_at?: string
          sidebar_collapsed?: boolean
          timezone?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_ai_keys: {
        Row: {
          created_at: string
          gemini_key: string | null
          openai_key: string | null
          preferred_provider: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gemini_key?: string | null
          openai_key?: string | null
          preferred_provider?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          gemini_key?: string | null
          openai_key?: string | null
          preferred_provider?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_app_models: {
        Row: {
          app_key: string
          created_at: string
          id: string
          model_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          app_key: string
          created_at?: string
          id?: string
          model_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          app_key?: string
          created_at?: string
          id?: string
          model_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_google_credentials: {
        Row: {
          client_id: string
          client_secret: string
          created_at: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          client_secret: string
          created_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          client_id?: string
          client_secret?: string
          created_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_settings: {
        Row: {
          ai_model: string
          chat_memory_size: number
          created_at: string
          email_greeting: string
          email_signature: string
          email_tone: string
          timezone: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_model?: string
          chat_memory_size?: number
          created_at?: string
          email_greeting?: string
          email_signature?: string
          email_tone?: string
          timezone?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_model?: string
          chat_memory_size?: number
          created_at?: string
          email_greeting?: string
          email_signature?: string
          email_tone?: string
          timezone?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      yx_brand_kits: {
        Row: {
          colors: NonNullable<Json>
          created_at: string
          description: string | null
          fonts: NonNullable<Json>
          id: string
          is_default: boolean
          logo_url: string | null
          name: string
          tone: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          colors?: NonNullable<Json>
          created_at?: string
          description?: string | null
          fonts?: NonNullable<Json>
          id?: string
          is_default?: boolean
          logo_url?: string | null
          name: string
          tone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          colors?: NonNullable<Json>
          created_at?: string
          description?: string | null
          fonts?: NonNullable<Json>
          id?: string
          is_default?: boolean
          logo_url?: string | null
          name?: string
          tone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      yx_community_assets: {
        Row: {
          author_name: string | null
          category: string
          created_at: string
          element_data: Json | null
          id: string
          is_public: boolean
          preview_url: string
          prompt: string | null
          tags: string[]
          title: string
          type: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          author_name?: string | null
          category: string
          created_at?: string
          element_data?: Json | null
          id?: string
          is_public?: boolean
          preview_url: string
          prompt?: string | null
          tags?: string[]
          title: string
          type?: string | null
          user_id: string
        }
        Update: {
          author_name?: string | null
          category?: string
          created_at?: string
          element_data?: Json | null
          id?: string
          is_public?: boolean
          preview_url?: string
          prompt?: string | null
          tags?: string[]
          title?: string
          type?: string | null
          user_id?: string
        }
        Relationships: []
      }
      yx_designs: {
        Row: {
          background: string | null
          brand_kit_id: string | null
          canvas_data: NonNullable<Json>
          created_at: string
          elements: Json | null
          format_label: string | null
          format_preset: string | null
          height: number
          id: string
          is_template: boolean
          name: string | null
          pages: Json | null
          parent_design_id: string | null
          preview_url: string | null
          tags: string[]
          title: string
          updated_at: string
          user_id: string
          width: number
        }
        ComputedFields: never
        Insert: {
          background?: string | null
          brand_kit_id?: string | null
          canvas_data?: NonNullable<Json>
          created_at?: string
          elements?: Json | null
          format_label?: string | null
          format_preset?: string | null
          height?: number
          id?: string
          is_template?: boolean
          name?: string | null
          pages?: Json | null
          parent_design_id?: string | null
          preview_url?: string | null
          tags?: string[]
          title: string
          updated_at?: string
          user_id: string
          width?: number
        }
        Update: {
          background?: string | null
          brand_kit_id?: string | null
          canvas_data?: NonNullable<Json>
          created_at?: string
          elements?: Json | null
          format_label?: string | null
          format_preset?: string | null
          height?: number
          id?: string
          is_template?: boolean
          name?: string | null
          pages?: Json | null
          parent_design_id?: string | null
          preview_url?: string | null
          tags?: string[]
          title?: string
          updated_at?: string
          user_id?: string
          width?: number
        }
        Relationships: [
          {
            foreignKeyName: "yx_designs_brand_kit_id_fkey"
            columns: ["brand_kit_id"]
            isOneToOne: false
            referencedRelation: "yx_brand_kits"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      gmail_connection_status: {
        Row: {
          expires_at: string | null
          google_email: string | null
          scopes: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          expires_at?: string | null
          google_email?: string | null
          scopes?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          expires_at?: string | null
          google_email?: string | null
          scopes?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      aws_decrypt_secret: { Args: { p_cipher: string }; Returns: string }
      aws_encrypt_secret: { Args: { p_plain: string }; Returns: string }
      biz_get_shared_card: { Args: { _token: string }; Returns: Json }
      chk_decrypt_secret: { Args: { p_cipher: string }; Returns: string }
      chk_encrypt_secret: { Args: { p_plain: string }; Returns: string }
      claim_next_campaign_schedule: {
        Args: { p_claim_limit?: number }
        Returns: {
          campaign_id: string
          created_at: string
          error: string | null
          failed_count: number
          html: string
          id: string
          scheduled_at: string
          sent_at: string | null
          sent_count: number
          status: string
          subject: string
          title: string
          total_count: number | null
          updated_at: string
          user_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "campaign_schedules"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      has_org_permission: {
        Args: { p_action: string; p_app: string; p_org_id: string }
        Returns: boolean
      }
      is_address_available: { Args: { _local: string }; Returns: boolean }
      is_org_admin: { Args: { p_org_id: string }; Returns: boolean }
      is_org_member: { Args: { p_org_id: string }; Returns: boolean }
      is_org_owner: { Args: { p_org_id: string }; Returns: boolean }
      lab_claim_tool_execution: {
        Args: { p_fingerprint: string; p_operation: string; p_user_id: string }
        Returns: Json
      }
      lab_finish_tool_execution: {
        Args: {
          p_fingerprint: string
          p_operation: string
          p_result: Json
          p_status: string
          p_token: string
          p_user_id: string
        }
        Returns: boolean
      }
      log_organization_action: {
        Args: {
          p_action: string
          p_app: string
          p_details?: Json
          p_entity_id: string
          p_entity_title: string
          p_entity_type: string
          p_org_id: string
        }
        Returns: string
      }
      meets_mfa_requirement: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      mg_inbound_check: { Args: { p_token: string }; Returns: undefined }
      mg_inbound_configs: {
        Args: { p_domains: string[]; p_token: string }
        Returns: {
          domain: string
          signing_key: string
          user_id: string
        }[]
      }
      mg_inbound_insert: {
        Args: { p_msg: Json; p_token: string; p_user_id: string }
        Returns: string
      }
      mg_inbound_mailboxes: {
        Args: { p_locals: string[]; p_token: string }
        Returns: {
          user_id: string
        }[]
      }
      mlh_search_knowledge: {
        Args: {
          p_agent_id?: string
          p_category?: string
          p_limit?: number
          p_query: string
        }
        Returns: {
          category: string
          content: string
          id: string
          relevance_score: number
          title: string
        }[]
      }
      organization_accept_invitation: {
        Args: { p_token: string }
        Returns: boolean
      }
      organization_backend_version: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      organization_invite: {
        Args: { p_email: string; p_org_id: string; p_permissions: Json }
        Returns: Json
      }
      organization_revoke_invitation: {
        Args: { p_invitation_id: string; p_org_id: string }
        Returns: boolean
      }
      organization_update_member: {
        Args: {
          p_member_id: string
          p_org_id: string
          p_permissions: Json
          p_status: string
        }
        Returns: boolean
      }
      pst_get_public_agent: {
        Args: { _id: string }
        Returns: {
          assistant_name: string
          company: string
          id: string
          prompt_instructions: string
          voice_name: string
          welcome_message: string
        }[]
      }
      skt_create_workspace_channel: {
        Args: {
          channel_name: string
          channel_type: string
          participant_ids?: string[]
        }
        Returns: string
      }
      skt_invite_channel_members: {
        Args: { participant_ids: string[]; target_channel: string }
        Returns: undefined
      }
      skt_is_channel_manager: {
        Args: { _channel_id: string }
        Returns: boolean
      }
      skt_is_channel_member: {
        Args: { _channel_id: string; _user_id: string }
        Returns: boolean
      }
      skt_is_channel_public: { Args: { _channel_id: string }; Returns: boolean }
      skt_open_direct_channel: { Args: { other_user: string }; Returns: string }
      skyachat_audit_ready: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      skyfacturation_audit_ready: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      skytask_audit_ready: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      skyvente_audit_ready: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      sl_track_link_visit: {
        Args: {
          p_code: string
          p_ip?: string
          p_referrer?: string
          p_user_agent?: string
        }
        Returns: string
      }
      sqr_record_scan: {
        Args: { p_ip?: string; p_slug: string; p_user_agent?: string }
        Returns: string
      }
      st_acquire_autonomy_lease: { Args: { p_token: string }; Returns: boolean }
      st_autonomy_health: {
        Args: Record<PropertyKey, never>
        Returns: {
          last_tick_at: string
          paused: boolean
        }[]
      }
      sv_finalize_invoice: {
        Args: { p_id: string; p_user_id: string }
        Returns: boolean
      }
      sv_next_doc_number: {
        Args: { p_type: string; p_user_id: string }
        Returns: string
      }
      sv_register_payment: {
        Args: {
          p_amount: number
          p_id: string
          p_method?: string
          p_user_id: string
        }
        Returns: boolean
      }
      sygn_complete_signature: {
        Args: { p_audit?: Json; p_doc_id: string }
        Returns: boolean
      }
    }
    Enums: {
      automation_status: "draft" | "active" | "paused"
      eco_action_type: "operation" | "decision" | "automated_agent" | "event"
      eco_color_code: "value_add" | "bottleneck" | "automated" | "waiting_time"
      eco_message_role: "user" | "assistant" | "system"
      eco_mission_status:
        | "draft"
        | "clarifying"
        | "reengineering"
        | "round_up_ready"
        | "completed"
      execution_status: "pending" | "running" | "success" | "error"
      noject_project_phase:
        | "lancement"
        | "planification"
        | "execution"
        | "cloture"
      noject_project_status: "actif" | "en_pause" | "termine" | "archive"
      noject_task_priority: "basse" | "moyenne" | "haute" | "critique"
      noject_task_status:
        | "a_faire"
        | "en_cours"
        | "en_revue"
        | "termine"
        | "bloque"
      psc_agent_run_kind: "scan_sheet" | "first_outreach" | "reply" | "followup"
      psc_agent_run_status: "success" | "error" | "skipped"
      psc_message_role: "pascal" | "prospect" | "system"
      psc_prospect_status:
        | "new"
        | "contacted"
        | "replied"
        | "meeting_booked"
        | "lost"
        | "paused"
      sa_contact_kind: "client" | "fournisseur" | "both"
      sa_doc_status:
        | "draft"
        | "sent"
        | "accepted"
        | "rejected"
        | "paid"
        | "signed"
        | "cancelled"
        | "approved"
        | "disputed"
      sa_doc_type: "quote" | "order" | "invoice" | "delivery" | "credit_note"
      sa_product_kind: "bien" | "service"
      trigger_type: "cron" | "new_email" | "new_event" | "new_task"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      automation_status: ["draft", "active", "paused"],
      eco_action_type: ["operation", "decision", "automated_agent", "event"],
      eco_color_code: ["value_add", "bottleneck", "automated", "waiting_time"],
      eco_message_role: ["user", "assistant", "system"],
      eco_mission_status: [
        "draft",
        "clarifying",
        "reengineering",
        "round_up_ready",
        "completed",
      ],
      execution_status: ["pending", "running", "success", "error"],
      noject_project_phase: [
        "lancement",
        "planification",
        "execution",
        "cloture",
      ],
      noject_project_status: ["actif", "en_pause", "termine", "archive"],
      noject_task_priority: ["basse", "moyenne", "haute", "critique"],
      noject_task_status: [
        "a_faire",
        "en_cours",
        "en_revue",
        "termine",
        "bloque",
      ],
      psc_agent_run_kind: ["scan_sheet", "first_outreach", "reply", "followup"],
      psc_agent_run_status: ["success", "error", "skipped"],
      psc_message_role: ["pascal", "prospect", "system"],
      psc_prospect_status: [
        "new",
        "contacted",
        "replied",
        "meeting_booked",
        "lost",
        "paused",
      ],
      sa_contact_kind: ["client", "fournisseur", "both"],
      sa_doc_status: [
        "draft",
        "sent",
        "accepted",
        "rejected",
        "paid",
        "signed",
        "cancelled",
        "approved",
        "disputed",
      ],
      sa_doc_type: ["quote", "order", "invoice", "delivery", "credit_note"],
      sa_product_kind: ["bien", "service"],
      trigger_type: ["cron", "new_email", "new_event", "new_task"],
    },
  },
} as const
