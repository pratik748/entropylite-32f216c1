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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      alert_preferences: {
        Row: {
          cooldown_minutes: number
          created_at: string
          default_drawdown_pct: number
          default_peak_drawdown_pct: number
          email_enabled: boolean
          refresh_hours: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cooldown_minutes?: number
          created_at?: string
          default_drawdown_pct?: number
          default_peak_drawdown_pct?: number
          email_enabled?: boolean
          refresh_hours?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          cooldown_minutes?: number
          created_at?: string
          default_drawdown_pct?: number
          default_peak_drawdown_pct?: number
          email_enabled?: boolean
          refresh_hours?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      api_credentials: {
        Row: {
          created_at: string
          created_by: string | null
          failure_count: number
          id: string
          is_active: boolean
          label: string | null
          last_error: string | null
          last_error_at: string | null
          last_latency_ms: number | null
          last_status: string | null
          last_used_at: string | null
          name: string
          notes: string | null
          provider: string | null
          success_count: number
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          failure_count?: number
          id?: string
          is_active?: boolean
          label?: string | null
          last_error?: string | null
          last_error_at?: string | null
          last_latency_ms?: number | null
          last_status?: string | null
          last_used_at?: string | null
          name: string
          notes?: string | null
          provider?: string | null
          success_count?: number
          updated_at?: string
          value: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          failure_count?: number
          id?: string
          is_active?: boolean
          label?: string | null
          last_error?: string | null
          last_error_at?: string | null
          last_latency_ms?: number | null
          last_status?: string | null
          last_used_at?: string | null
          name?: string
          notes?: string | null
          provider?: string | null
          success_count?: number
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      api_key_health: {
        Row: {
          credential_name: string
          failure_count: number
          is_configured: boolean
          last_error: string | null
          last_error_at: string | null
          last_latency_ms: number | null
          last_status: string | null
          last_used_at: string | null
          provider: string
          source: string
          success_count: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          credential_name: string
          failure_count?: number
          is_configured?: boolean
          last_error?: string | null
          last_error_at?: string | null
          last_latency_ms?: number | null
          last_status?: string | null
          last_used_at?: string | null
          provider: string
          source: string
          success_count?: number
          updated_at?: string
        }
        Update: {
          credential_name?: string
          failure_count?: number
          is_configured?: boolean
          last_error?: string | null
          last_error_at?: string | null
          last_latency_ms?: number | null
          last_status?: string | null
          last_used_at?: string | null
          provider?: string
          source?: string
          success_count?: number
          updated_at?: string
        }
        Relationships: []
      }
      asset_graph_edges: {
        Row: {
          as_of: string
          dst: string
          edge_type: string
          meta: Json | null
          src: string
          weight: number
        }
        ComputedFields: never
        Insert: {
          as_of?: string
          dst: string
          edge_type: string
          meta?: Json | null
          src: string
          weight: number
        }
        Update: {
          as_of?: string
          dst?: string
          edge_type?: string
          meta?: Json | null
          src?: string
          weight?: number
        }
        Relationships: []
      }
      cadence_entries: {
        Row: {
          concept: string
          created_at: string
          discipline: string
          failure_modes: NonNullable<Json>
          generation_meta: NonNullable<Json>
          id: string
          image_url: string | null
          inside_annotation: string
          inside_caption: string
          mathematical_core: NonNullable<Json>
          providers_used: NonNullable<Json>
          publish_date: string
          read_minutes: number
          slug: string
          tagline: string
          why_it_matters: string
        }
        ComputedFields: never
        Insert: {
          concept: string
          created_at?: string
          discipline: string
          failure_modes?: NonNullable<Json>
          generation_meta?: NonNullable<Json>
          id?: string
          image_url?: string | null
          inside_annotation: string
          inside_caption: string
          mathematical_core?: NonNullable<Json>
          providers_used?: NonNullable<Json>
          publish_date: string
          read_minutes?: number
          slug: string
          tagline: string
          why_it_matters: string
        }
        Update: {
          concept?: string
          created_at?: string
          discipline?: string
          failure_modes?: NonNullable<Json>
          generation_meta?: NonNullable<Json>
          id?: string
          image_url?: string | null
          inside_annotation?: string
          inside_caption?: string
          mathematical_core?: NonNullable<Json>
          providers_used?: NonNullable<Json>
          publish_date?: string
          read_minutes?: number
          slug?: string
          tagline?: string
          why_it_matters?: string
        }
        Relationships: []
      }
      cadence_topics_used: {
        Row: {
          entry_id: string | null
          topic: string
          used_at: string
        }
        ComputedFields: never
        Insert: {
          entry_id?: string | null
          topic: string
          used_at?: string
        }
        Update: {
          entry_id?: string | null
          topic?: string
          used_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cadence_topics_used_entry_id_fkey"
            columns: ["entry_id"]
            isOneToOne: false
            referencedRelation: "cadence_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      calibration_params: {
        Row: {
          alpha: number
          beta: number
          brier_score: number
          fit_at: string
          gamma: number
          id: number
          n_samples: number
        }
        ComputedFields: never
        Insert: {
          alpha?: number
          beta?: number
          brier_score?: number
          fit_at?: string
          gamma?: number
          id?: number
          n_samples?: number
        }
        Update: {
          alpha?: number
          beta?: number
          brier_score?: number
          fit_at?: string
          gamma?: number
          id?: number
          n_samples?: number
        }
        Relationships: []
      }
      clank_activation_events: {
        Row: {
          activated_at: string
          activation_probability: number
          clank_score_at_activation: number
          constraint_id: string
          id: string
          notes: string | null
          observed_price_impact: number | null
          observed_vol_change: number | null
          observed_volume_impact: number | null
          outcome_accuracy: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activated_at?: string
          activation_probability?: number
          clank_score_at_activation?: number
          constraint_id: string
          id?: string
          notes?: string | null
          observed_price_impact?: number | null
          observed_vol_change?: number | null
          observed_volume_impact?: number | null
          outcome_accuracy?: number | null
          user_id: string
        }
        Update: {
          activated_at?: string
          activation_probability?: number
          clank_score_at_activation?: number
          constraint_id?: string
          id?: string
          notes?: string | null
          observed_price_impact?: number | null
          observed_vol_change?: number | null
          observed_volume_impact?: number | null
          outcome_accuracy?: number | null
          user_id?: string
        }
        Relationships: []
      }
      clank_confidence_overrides: {
        Row: {
          adjusted_confidence: number
          constraint_id: string
          id: string
          last_updated: string
          sample_count: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          adjusted_confidence?: number
          constraint_id: string
          id?: string
          last_updated?: string
          sample_count?: number
          user_id: string
        }
        Update: {
          adjusted_confidence?: number
          constraint_id?: string
          id?: string
          last_updated?: string
          sample_count?: number
          user_id?: string
        }
        Relationships: []
      }
      engine_regime_stats: {
        Row: {
          alpha: number
          beta: number
          engine_id: string
          n: number
          regime: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alpha?: number
          beta?: number
          engine_id: string
          n?: number
          regime: string
          updated_at?: string
        }
        Update: {
          alpha?: number
          beta?: number
          engine_id?: string
          n?: number
          regime?: string
          updated_at?: string
        }
        Relationships: []
      }
      engine_reliability: {
        Row: {
          engine_id: string
          hit_rate: number
          n: number
          regime: string
          ticker_class: string
          updated_at: string
          wins: number
        }
        ComputedFields: never
        Insert: {
          engine_id: string
          hit_rate?: number
          n?: number
          regime?: string
          ticker_class?: string
          updated_at?: string
          wins?: number
        }
        Update: {
          engine_id?: string
          hit_rate?: number
          n?: number
          regime?: string
          ticker_class?: string
          updated_at?: string
          wins?: number
        }
        Relationships: []
      }
      locked_exits: {
        Row: {
          buy_price: number
          currency: string
          exit_price: number
          id: string
          locked_at: string
          peak_price: number
          pnl_abs: number
          pnl_pct: number
          position_key: string
          quantity: number
          ticker: string
          trigger_reason: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          buy_price?: number
          currency?: string
          exit_price?: number
          id?: string
          locked_at?: string
          peak_price?: number
          pnl_abs?: number
          pnl_pct?: number
          position_key: string
          quantity?: number
          ticker: string
          trigger_reason?: string
          user_id: string
        }
        Update: {
          buy_price?: number
          currency?: string
          exit_price?: number
          id?: string
          locked_at?: string
          peak_price?: number
          pnl_abs?: number
          pnl_pct?: number
          position_key?: string
          quantity?: number
          ticker?: string
          trigger_reason?: string
          user_id?: string
        }
        Relationships: []
      }
      lodger_trades: {
        Row: {
          actual_hold_min: number
          created_at: string
          divergence_pct: number
          drawdown_elasticity: number
          entry_px: number
          entry_ts: number
          exec_latency_ms: number
          exit_px: number
          exit_ts: number
          expected_hold_min: number
          expected_pct: number
          id: string
          lesson: string | null
          liquidity_score: number
          pattern_id: string | null
          pnl_abs: number
          pnl_pct: number
          qty: number
          realized_sharpe: number
          reflex_score: number
          regime: string
          side: string
          slippage_bps: number
          tags: NonNullable<Json>
          ticker: string
          user_id: string
          vol_at_entry: number
        }
        ComputedFields: never
        Insert: {
          actual_hold_min?: number
          created_at?: string
          divergence_pct?: number
          drawdown_elasticity?: number
          entry_px?: number
          entry_ts: number
          exec_latency_ms?: number
          exit_px?: number
          exit_ts: number
          expected_hold_min?: number
          expected_pct?: number
          id?: string
          lesson?: string | null
          liquidity_score?: number
          pattern_id?: string | null
          pnl_abs?: number
          pnl_pct?: number
          qty?: number
          realized_sharpe?: number
          reflex_score?: number
          regime?: string
          side?: string
          slippage_bps?: number
          tags?: NonNullable<Json>
          ticker: string
          user_id: string
          vol_at_entry?: number
        }
        Update: {
          actual_hold_min?: number
          created_at?: string
          divergence_pct?: number
          drawdown_elasticity?: number
          entry_px?: number
          entry_ts?: number
          exec_latency_ms?: number
          exit_px?: number
          exit_ts?: number
          expected_hold_min?: number
          expected_pct?: number
          id?: string
          lesson?: string | null
          liquidity_score?: number
          pattern_id?: string | null
          pnl_abs?: number
          pnl_pct?: number
          qty?: number
          realized_sharpe?: number
          reflex_score?: number
          regime?: string
          side?: string
          slippage_bps?: number
          tags?: NonNullable<Json>
          ticker?: string
          user_id?: string
          vol_at_entry?: number
        }
        Relationships: []
      }
      odgs_gradient_state: {
        Row: {
          allocation_scales: NonNullable<Json>
          asset_biases: NonNullable<Json>
          feature_weights: NonNullable<Json>
          generation: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          allocation_scales?: NonNullable<Json>
          asset_biases?: NonNullable<Json>
          feature_weights?: NonNullable<Json>
          generation?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          allocation_scales?: NonNullable<Json>
          asset_biases?: NonNullable<Json>
          feature_weights?: NonNullable<Json>
          generation?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      odgs_trade_ledger: {
        Row: {
          asset: string
          asset_class: string
          created_at: string
          duration_hours: number
          feature_momentum: number
          feature_regime: string
          feature_sentiment: number
          feature_vol: number
          id: string
          pnl_pct: number
          return_abs: number
          source: string
          trade_timestamp: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          asset: string
          asset_class?: string
          created_at?: string
          duration_hours?: number
          feature_momentum?: number
          feature_regime?: string
          feature_sentiment?: number
          feature_vol?: number
          id?: string
          pnl_pct?: number
          return_abs?: number
          source?: string
          trade_timestamp: number
          user_id: string
        }
        Update: {
          asset?: string
          asset_class?: string
          created_at?: string
          duration_hours?: number
          feature_momentum?: number
          feature_regime?: string
          feature_sentiment?: number
          feature_vol?: number
          id?: string
          pnl_pct?: number
          return_abs?: number
          source?: string
          trade_timestamp?: number
          user_id?: string
        }
        Relationships: []
      }
      opportunities: {
        Row: {
          bottleneck: Json | null
          created_at: string
          direction: number
          factors: NonNullable<Json>
          frozen_features: NonNullable<Json>
          horizon_days: number
          id: string
          os: number
          published: boolean
          regime: string | null
          reject_reasons: string[] | null
          signal_class: string
          symbol: string
        }
        ComputedFields: never
        Insert: {
          bottleneck?: Json | null
          created_at?: string
          direction: number
          factors: NonNullable<Json>
          frozen_features?: NonNullable<Json>
          horizon_days: number
          id?: string
          os: number
          published?: boolean
          regime?: string | null
          reject_reasons?: string[] | null
          signal_class: string
          symbol: string
        }
        Update: {
          bottleneck?: Json | null
          created_at?: string
          direction?: number
          factors?: NonNullable<Json>
          frozen_features?: NonNullable<Json>
          horizon_days?: number
          id?: string
          os?: number
          published?: boolean
          regime?: string | null
          reject_reasons?: string[] | null
          signal_class?: string
          symbol?: string
        }
        Relationships: []
      }
      opportunity_outcomes: {
        Row: {
          filled_at: string | null
          fwd_return: number | null
          hit: boolean | null
          horizon_days: number
          opportunity_id: string
        }
        ComputedFields: never
        Insert: {
          filled_at?: string | null
          fwd_return?: number | null
          hit?: boolean | null
          horizon_days: number
          opportunity_id: string
        }
        Update: {
          filled_at?: string | null
          fwd_return?: number | null
          hit?: boolean | null
          horizon_days?: number
          opportunity_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "opportunity_outcomes_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "opportunities"
            referencedColumns: ["id"]
          },
        ]
      }
      portfolio_watch: {
        Row: {
          alert_state: NonNullable<Json>
          created_at: string
          drawdown_pct: number
          entry_price: number
          id: string
          last_analysis_at: string | null
          last_conviction: number | null
          last_max_profit_target: number | null
          last_price: number | null
          last_verdict: string | null
          muted: boolean
          peak_drawdown_pct: number
          peak_price: number | null
          quantity: number
          ticker: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alert_state?: NonNullable<Json>
          created_at?: string
          drawdown_pct?: number
          entry_price: number
          id?: string
          last_analysis_at?: string | null
          last_conviction?: number | null
          last_max_profit_target?: number | null
          last_price?: number | null
          last_verdict?: string | null
          muted?: boolean
          peak_drawdown_pct?: number
          peak_price?: number | null
          quantity?: number
          ticker: string
          updated_at?: string
          user_id: string
        }
        Update: {
          alert_state?: NonNullable<Json>
          created_at?: string
          drawdown_pct?: number
          entry_price?: number
          id?: string
          last_analysis_at?: string | null
          last_conviction?: number | null
          last_max_profit_target?: number | null
          last_price?: number | null
          last_verdict?: string | null
          muted?: boolean
          peak_drawdown_pct?: number
          peak_price?: number | null
          quantity?: number
          ticker?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      risk_alerts: {
        Row: {
          alert_type: string
          created_at: string
          dismissed: boolean
          email_status: string
          id: string
          message: string
          payload: NonNullable<Json>
          severity: string
          ticker: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alert_type: string
          created_at?: string
          dismissed?: boolean
          email_status?: string
          id?: string
          message: string
          payload?: NonNullable<Json>
          severity?: string
          ticker: string
          title: string
          user_id: string
        }
        Update: {
          alert_type?: string
          created_at?: string
          dismissed?: boolean
          email_status?: string
          id?: string
          message?: string
          payload?: NonNullable<Json>
          severity?: string
          ticker?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      scar_memory: {
        Row: {
          corroboration: number
          created_at: string
          failure_pattern: string
          id: string
          momentum_bucket: string
          permanent: boolean
          realized_pnl_pct: number
          regime: string
          scar_score: number
          sentiment_bucket: string
          signal_type: string
          ticker: string
          user_id: string
          vol_bucket: string
        }
        ComputedFields: never
        Insert: {
          corroboration?: number
          created_at?: string
          failure_pattern: string
          id?: string
          momentum_bucket: string
          permanent?: boolean
          realized_pnl_pct?: number
          regime: string
          scar_score?: number
          sentiment_bucket: string
          signal_type: string
          ticker: string
          user_id: string
          vol_bucket: string
        }
        Update: {
          corroboration?: number
          created_at?: string
          failure_pattern?: string
          id?: string
          momentum_bucket?: string
          permanent?: boolean
          realized_pnl_pct?: number
          regime?: string
          scar_score?: number
          sentiment_bucket?: string
          signal_type?: string
          ticker?: string
          user_id?: string
          vol_bucket?: string
        }
        Relationships: []
      }
      signal_outcomes: {
        Row: {
          action: string
          agreement: number
          bucket_a_dir: number
          bucket_b_dir: number
          bucket_c_dir: number
          calibrated_prob: number
          cost_haircut: number
          engines: NonNullable<Json>
          ensemble_score: number
          entry_price: number
          expected_r: number
          fired_at: string
          id: string
          outcome_at: string | null
          outcome_pct: number | null
          outcome_price: number | null
          outcome_won: number | null
          regime: string
          source: string
          stop_loss: number | null
          target_price: number | null
          ticker: string
          ticker_class: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          agreement?: number
          bucket_a_dir?: number
          bucket_b_dir?: number
          bucket_c_dir?: number
          calibrated_prob?: number
          cost_haircut?: number
          engines?: NonNullable<Json>
          ensemble_score?: number
          entry_price?: number
          expected_r?: number
          fired_at?: string
          id?: string
          outcome_at?: string | null
          outcome_pct?: number | null
          outcome_price?: number | null
          outcome_won?: number | null
          regime?: string
          source?: string
          stop_loss?: number | null
          target_price?: number | null
          ticker: string
          ticker_class?: string
          user_id?: string | null
        }
        Update: {
          action?: string
          agreement?: number
          bucket_a_dir?: number
          bucket_b_dir?: number
          bucket_c_dir?: number
          calibrated_prob?: number
          cost_haircut?: number
          engines?: NonNullable<Json>
          ensemble_score?: number
          entry_price?: number
          expected_r?: number
          fired_at?: string
          id?: string
          outcome_at?: string | null
          outcome_pct?: number | null
          outcome_price?: number | null
          outcome_won?: number | null
          regime?: string
          source?: string
          stop_loss?: number | null
          target_price?: number | null
          ticker?: string
          ticker_class?: string
          user_id?: string | null
        }
        Relationships: []
      }
      site_page_visibility: {
        Row: {
          is_visible: boolean
          page_key: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          is_visible?: boolean
          page_key: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          is_visible?: boolean
          page_key?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      statarb_outcomes: {
        Row: {
          actual_outcome: string
          closed_at: string
          created_at: string
          expected_half_life: number
          id: string
          pair: string
          pnl_bps: number
          regime_at_entry: string
          s_final: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actual_outcome: string
          closed_at?: string
          created_at?: string
          expected_half_life?: number
          id?: string
          pair: string
          pnl_bps?: number
          regime_at_entry: string
          s_final?: number
          user_id: string
        }
        Update: {
          actual_outcome?: string
          closed_at?: string
          created_at?: string
          expected_half_life?: number
          id?: string
          pair?: string
          pnl_bps?: number
          regime_at_entry?: string
          s_final?: number
          user_id?: string
        }
        Relationships: []
      }
      twrd_claims: {
        Row: {
          alpha: number
          beta: number
          created_at: string
          decay_rate: number
          domain: string
          evidence: NonNullable<Json>
          id: string
          object: string
          relation: string
          subject: string
          superseded_by: string | null
          truth_score: number
          valid_from: string
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          alpha?: number
          beta?: number
          created_at?: string
          decay_rate?: number
          domain: string
          evidence?: NonNullable<Json>
          id?: string
          object: string
          relation: string
          subject: string
          superseded_by?: string | null
          truth_score: number
          valid_from?: string
          valid_until?: string | null
        }
        Update: {
          alpha?: number
          beta?: number
          created_at?: string
          decay_rate?: number
          domain?: string
          evidence?: NonNullable<Json>
          id?: string
          object?: string
          relation?: string
          subject?: string
          superseded_by?: string | null
          truth_score?: number
          valid_from?: string
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "twrd_claims_superseded_by_fkey"
            columns: ["superseded_by"]
            isOneToOne: false
            referencedRelation: "twrd_claims"
            referencedColumns: ["id"]
          },
        ]
      }
      twrd_contradictions: {
        Row: {
          claim_a: string
          claim_b: string
          detected_at: string
        }
        ComputedFields: never
        Insert: {
          claim_a: string
          claim_b: string
          detected_at?: string
        }
        Update: {
          claim_a?: string
          claim_b?: string
          detected_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "twrd_contradictions_claim_a_fkey"
            columns: ["claim_a"]
            isOneToOne: false
            referencedRelation: "twrd_claims"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "twrd_contradictions_claim_b_fkey"
            columns: ["claim_b"]
            isOneToOne: false
            referencedRelation: "twrd_claims"
            referencedColumns: ["id"]
          },
        ]
      }
      twrd_feedback: {
        Row: {
          claim_id: string | null
          id: string
          observed_at: string
          outcome: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          claim_id?: string | null
          id?: string
          observed_at?: string
          outcome: number
          user_id?: string | null
        }
        Update: {
          claim_id?: string | null
          id?: string
          observed_at?: string
          outcome?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "twrd_feedback_claim_id_fkey"
            columns: ["claim_id"]
            isOneToOne: false
            referencedRelation: "twrd_claims"
            referencedColumns: ["id"]
          },
        ]
      }
      twrd_sources: {
        Row: {
          alpha: number
          beta: number
          domain: string
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alpha?: number
          beta?: number
          domain: string
          id: string
          updated_at?: string
        }
        Update: {
          alpha?: number
          beta?: number
          domain?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      twrd_weights: {
        Row: {
          b: number
          id: number
          updated_at: string
          w1: number
          w2: number
          w3: number
          w4: number
          w5: number
        }
        ComputedFields: never
        Insert: {
          b?: number
          id?: number
          updated_at?: string
          w1?: number
          w2?: number
          w3?: number
          w4?: number
          w5?: number
        }
        Update: {
          b?: number
          id?: number
          updated_at?: string
          w1?: number
          w2?: number
          w3?: number
          w4?: number
          w5?: number
        }
        Relationships: []
      }
      user_analysis_history: {
        Row: {
          buy_price: number
          confidence: number
          created_at: string
          current_price: number
          id: string
          suggestion: string
          ticker: string
          timestamp: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          buy_price: number
          confidence: number
          created_at?: string
          current_price: number
          id?: string
          suggestion: string
          ticker: string
          timestamp: number
          user_id: string
        }
        Update: {
          buy_price?: number
          confidence?: number
          created_at?: string
          current_price?: number
          id?: string
          suggestion?: string
          ticker?: string
          timestamp?: number
          user_id?: string
        }
        Relationships: []
      }
      user_portfolios: {
        Row: {
          analysis: Json | null
          buy_price: number
          created_at: string
          id: string
          quantity: number
          ticker: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analysis?: Json | null
          buy_price: number
          created_at?: string
          id?: string
          quantity: number
          ticker: string
          updated_at?: string
          user_id: string
        }
        Update: {
          analysis?: Json | null
          buy_price?: number
          created_at?: string
          id?: string
          quantity?: number
          ticker?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      record_key_health: {
        Args: {
          _error?: string
          _latency_ms: number
          _name: string
          _provider: string
          _source: string
          _status: string
        }
        Returns: undefined
      }
      record_key_telemetry: {
        Args: {
          _error?: string
          _latency_ms: number
          _name: string
          _provider: string
          _status: string
        }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
