(function (global) {
  const dict = {
    es: {
      period_aria: "Período de los datos", period_ytd: "Acumulado del año (YTD)", period_month: "Último mes", period_vs: "vs {prev}", period_ytd_hint: "Enero hasta el último mes con datos.",
      hl_delta_title_month: "Cambio frente al mes anterior: unidades (y %) y participación en puntos porcentuales.", list_delta_title: "Unidades frente al mes anterior",
      month_lists_error: "No se pudieron cargar los modelos del mes.",
      pie_title: "Composición de los electrificados", pie_lead: "Participación sobre el total de electrificados (BEV + PHEV + HEV), no sobre el mercado total.", pie_center: "electrificados", pie_aria: "Gráfico circular de la composición de los electrificados", pie_total: "Total electrificados", pie_share: "Participación",
      pt_phev: "Híbridos enchufables (PHEV + REEV)", pt_phev_short: "PHEV + REEV", reev_note: "REEV (eléctricos de autonomía extendida) incluidos: {models}.",
      language: "Idioma", lang_es: "Español (Paraguay)", lang_pt: "Português (Brasil)", lang_en: "English (Estados Unidos)", loading: "Cargando…", spanish: "Español", portuguese: "Português", english: "English",
      nav_home: "Inicio", nav_share: "Participación", nav_volumes: "Volúmenes", nav_models: "Marcas", nav_trajectories: "Trayectorias", nav_chargers: "Cargadores", chargers_sub_aria: "Cargadores", chargers_sub_current: "Red actual", chargers_sub_history: "Datos históricos", nav_vehicles: "Vehículos", nav_mercado: "Mercado", nav_marcas: "Marcas y modelos", nav_carga: "Carga", nav_datos: "Datos y método",
      theme_dark: "Oscuro", theme_light: "Claro", theme_aria: "Cambiar tema", primary_nav: "Principal", page_home: "Paraguay EV Market — importaciones", page_share: "Participación — Paraguay EV Market", page_volumes: "Volúmenes — Paraguay EV Market", page_chargers: "Cargadores DC — Paraguay EV Market", page_trajectories: "Trayectorias — Paraguay EV Market", prev_home: "← Inicio", next_volumes: "Volúmenes →", prev_share: "← Participación", next_home: "Inicio", prev_volumes: "← Volúmenes", next_chargers: "Cargadores →", next_trajectories: "Trayectorias →", prev_trajectories: "← Trayectorias",
      
      page_mercado: "Mercado — Paraguay EV Market", page_marcas: "Marcas y modelos — Paraguay EV Market", page_datos: "Datos y método — Paraguay EV Market",
      mercado_title: "Mercado",
      mercado_share_title: "Participación mensual",
      mercado_vol_title: "Unidades por mes", mercado_annual_title: "Comparación por año", annual_vs: "comparado con {prev}",
      mm_title: "Marcas y modelos",
      mm_search: "Buscar marca o modelo", mm_search_aria: "Buscar en marcas y modelos",
      mm_brand_table: "Marcas",
      mild_col: "mild", mm_pct_total: "% del total", mm_filters_show: "Cambiar", mm_filters_hide: "Ocultar", mm_filters: "Filtros", share_view_elec: "Sin combustión", share_view_ice: "Con combustión", carga_networks_title: "Conectores por red", chart_scroll_hint: "Deslizá para ver más redes →", kpi_ops_sub: "redes con puntos públicos", kpi_connectors: "Conectores", kpi_pub_points_sub: "ubicaciones DC abiertas y en funcionamiento", kpi_pub_points: "Puntos de carga públicos", kpi_growth: "Crecimiento", unit_one: "unidad", unit_connectors_one: "conector", unit_connectors: "conectores", unit_sites_one: "ubicación", unit_sites: "ubicaciones", popup_plugshare: "Ver en PlugShare", popup_kw_unknown: "kW no informado", popup_power: "Potencia máx.", datos_def_gbt_adapter: "Adaptador GB/T: algunas ubicaciones ofrecen un adaptador para autos GB/T. Un adaptador no es un conector: no se suma a los conectores ni a los totales y se muestra aparte («+ N ubicaciones con adaptador GB/T»).", gbt_adapter_series: "GB/T (adaptador)", gbt_adapter_hover_one: "+ {n} adaptador", gbt_adapter_short: "adapt.", gbt_adapter_hover: "+ {n} adaptadores", gbt_adapter_text: "GB/T con adaptador", kpi_gbt_adapter_one: "+ 1 ubicación con adaptador GB/T", kpi_gbt_adapter: "+ {n} ubicaciones con adaptador GB/T", datos_def_access: "Carga, Público: ubicaciones de acceso público y en funcionamiento (sin las que están en mantenimiento, parcialmente en mantenimiento o por abrir). Público y restringido: todo el inventario, incluidas las restringidas y las residenciales/privadas.", kpi_ops_sub_all: "redes con puntos de carga", kpi_growth_na: "sin dato comparable", kpi_growth_sub_all: "vs. total del levantamiento de {period}", kpi_points_sub_all: "ubicaciones DC con cualquier acceso y estado", kpi_points: "Puntos de carga", access_mode_all: "Público y restringido", access_mode_public: "Público", kpi_growth_sub: "vs. levantamiento de {period}", carga_sites_foot: "{sites} ubicaciones en {nets} redes", carga_sites_axis: "Ubicaciones", carga_sites_title: "Ubicaciones de carga por red", carga_search: "Buscar nombre, ciudad o red", datos_file_hist_summary: "Historial de cargadores por informe (CSV)", datos_file_hist_points: "Historial de cargadores por ubicación (CSV)", datos_files_note: "El archivo de totales trae más de una serie. El sitio usa solo la de vehículos livianos (segmento leve) y nunca suma una serie con otra.", datos_def_ice: "Combustión (ICE): el resto, es decir el total menos BEV, PHEV + REEV, HEV y mild.", datos_def_light: "Vehículos livianos: automóviles y camionetas livianas. No incluye camiones, buses ni recreativos.", datos_def_share: "Participación: porcentaje sobre el total de vehículos livianos del mismo mes o período.", datos_def_model: "Modelo: marca + modelo + motorización. Un mismo nombre a combustión y eléctrico son dos modelos. Las versiones se ven al tocar el modelo.", datos_src_aduana: "Vehículos: importaciones registradas por la Aduana Nacional del Paraguay (datos abiertos), unidades por mes.", datos_src_hist: "Historial de cargadores: informes periódicos publicados entre ene 2024 y mar 2025, leídos tal como se imprimieron, más nuestros propios levantamientos con fecha. No se estiman los meses sin corte.", datos_src_growth: "Crecimiento de puntos de carga: la base es el informe de mar 2025, un levantamiento distinto del inventario actual, así que la comparación es aproximada. En «Público» cuenta solo las ubicaciones que el informe marcaba en funcionamiento; en «Público y restringido», todas las que listaba. Las próximas comparaciones usarán nuestros propios levantamientos.",
      datos_title: "Datos y método", datos_lead: "De dónde salen los números, qué significa cada sigla y la tabla mensual completa.",
      datos_files: "Archivos", datos_file_market: "Totales mensuales (CSV)", datos_file_models: "Marcas y modelos (CSV)", datos_file_chargers: "Cargadores DC (CSV)", datos_file_summary: "Resumen de Inicio (JSON)",
      datos_defs: "Definiciones",
      datos_def_bev: "BEV: auto 100% eléctrico. Se carga con un cable.",
      datos_def_phev: "Híbridos enchufables (PHEV + REEV): tienen batería y motor de combustión, y se cargan con un cable. Incluyen los REEV (eléctricos de autonomía extendida), en los que el motor de combustión sirve sobre todo para generar electricidad.",
      datos_def_hev: "HEV: híbrido no enchufable. La batería se carga con el motor y al frenar; no tiene enchufe.",
      datos_def_mild: "mild (híbrido leve): una batería pequeña asiste al motor. En los datos se cuenta aparte de los HEV; juntos forman los híbridos no enchufables (HEV + mild).",
      datos_def_0km: "0 km: el sitio muestra por defecto solo vehículos nuevos. El interruptor «Nuevos y usados» suma también los usados.",
      datos_def_plug: "Enchufable: BEV + PHEV + REEV, los que se cargan con un cable.",
      datos_source_title: "Fuente y corte",
      datos_cutoff: "Vehículos hasta {period}.",
      datos_chargers_src: "Cargadores: PlugShare, actualización 2 oct 2026.",
      datos_table: "Tabla mensual: unidades y porcentajes",
      datos_proj: "La línea punteada de las trayectorias prolonga lo ya observado. Es ilustrativa, no un pronóstico.",
      carga_table_toggle: "Ubicaciones",
      card_mercado: "Mercado",
      card_marcas: "Marcas y modelos",
      card_datos: "Datos y método",
      home_title: "Mercado híbrido / eléctrico en Paraguay",
      home_lead: "Importaciones mensuales de vehículos en Paraguay: eléctricos de batería (BEV), híbridos enchufables (PHEV + REEV), híbridos no enchufables (HEV + mild) y combustión (ICE).",
      explore: "Explorar", card_share: "Participación (%)", card_volumes: "Volúmenes (unidades)", card_chargers: "Cargadores DC", card_chargers_desc: "PlugShare, 2 oct 2026.", latest_breakdown: "Último mes — desglose", home_yty_badge: "Últimos 12 meses", home_yty_title: "Participación mensual, últimos 12 meses", source_aduana: "Datos: Aduana Nacional del Paraguay.", data_badge: "Aduana PY · datos abiertos", share_badge: "Trayectoria · %", volumes_badge: "Unidades absolutas", others_mild: "mild (híbrido leve)", source_plugshare: "Datos: PlugShare · actualización 2 oct 2026.", inspired: "Inspirado en el espíritu de", not_clone: "— no es un clon.", last_month: "Último mes", ytd_total: "Total del año", units_hs: "unidades",
      share_title: "Participación por tipo de motorización", share_axis: "% del total", share_axis_elec: "% sin ICE", share_axis_ice: "% ICE", share_axis_elec_short: "% sin ICE", share_axis_ice_short: "ICE %", share_of_total: "del total", month: "Mes", exact_pct: "Tabla — porcentajes exactos", ice_formula: "ICE: el resto del total. Ver <a href='datos.html#definiciones'>Datos y método</a>",
      elec_view_all: "Todos sin ICE", elec_view_hev: "Híbridos no enchufables (HEV + mild)", elec_view_hev_banner: "Híbridos no enchufables (HEV + mild): HEV y mild (híbrido leve). No se enchufan.", elec_view_aria: "Vista de electrificados",
      volumes_title: "Volúmenes: enchufables, híbridos y combustión", electrified: "Enchufables e híbridos (sin ICE)", all_categories: "Todas las categorías (+ ICE)", units_categories: "Unidades (categorías)", units_no_ice: "Unidades (sin ICE)", exact_units_pct: "Tabla — unidades y porcentajes exactos", includes_new_used: "Incluye vehículos nuevos y usados.",
      chargers_title: "Cargadores DC en Paraguay", chargers_badge: "PlugShare · actualización 2 oct 2026", dc_only: "Solo DC", map: "Mapa", access: "Acceso", all: "Todos", public: "Público", restricted: "Restringido", private: "Residencial/privado", power_band: "Rango kW", all_bands: "Todas", breakdown: "Desglose", table: "Tabla", map_aria: "Mapa de cargadores DC", showing: "Mostrando", locations: "ubicaciones", power_estimated: "potencia estimada cuando no hay un valor publicado", operators: "Operadoras", network: "Red", power: "Potencia", not_published: "No publicado", from_locations: "de {n} ubicaciones", by_power: "Por rango de potencia", by_status: "Por estado", top_operators: "Principales operadoras", name: "Nombre", city: "Ciudad", dept: "Dpto.", plugs_short: "Conectores", max_kw: "kW máx.", band: "Rango", kw_source: "Origen de kW", status: "Estado", access_col: "Acceso", no_value: "—", plugshare_link: "PlugShare →",  connector_chart_title: "Conectores CCS vs GB/T", connector_chart_foot: "con el filtro actual", network_pie_title: "Cantidad de cargadores DC según red de carga", network_bar_title: "Tipos y cantidad de conectores DC según red de carga",  network_chart_foot: "ordenado por cantidad de cargadores · filtro del mapa", n_chargers: "N.º de cargadores", unknown_operator: "No informado", no_network: "Sin red", public_inventory: "Datos: PlugShare · actualización 2 oct 2026.", chargers_history_title: "Historial", history_other_networks: "Otras", app_label: "App", app_other: "Sin app registrada", carga_apps_title: "¿Cuántos cargadores hay disponibles en cada app de carga?", carga_apps_networks: "Redes que usan esta app", carga_apps_networks_none: "Redes sin app registrada", app_download: "Descargar", app_website: "Sitio de la plataforma", app_badge_ios: "Consíguelo en el App Store", app_badge_android: "Disponible en Google Play", app_detail_close: "Cerrar", carga_apps_lead: "App con la que se habilita la carga en cada ubicación. La app puede ser de otra red (por ejemplo, Automotor usa la app EverGo).", carga_apps_foot: "{withApp} de {sites} ubicaciones con app registrada", chargers_history_series: "Locales", chargers_history_networks_title: "Por red", chargers_history_networks_axis: "Gráfico de redes",
      units: "unidades", total: "Total", electrified_short: "Electrificados", source_error: "No se pudo cargar",
      traj_badge: "Tendencia", traj_title: "Trayectorias de adopción", traj_disclaimer: "La línea punteada extiende la tendencia observada. Es ilustrativa, no un pronóstico.", traj_extra_title: "Proyección: participación BEV / PHEV + REEV / HEV / ICE", traj_ttm_title: "Participación acumulada 12 meses", traj_axis_share: "% del total (ajustado)", traj_ttm_axis: "Acumulado 12 meses", traj_ttm_axis_partial: "Acumulado (menos de 12 meses)", traj_fit: "ajuste", traj_proj: "proyección", traj_window: "ventana", traj_months_short: "meses", traj_observed: "Observado", traj_ttm_partial_label: "Menos de 12 meses disponibles", traj_ttm_full_label: "Acumulado 12 meses", traj_available: "disponibles", card_traj: "Trayectorias", card_traj_desc: "Proyección ilustrativa y participación acumulada de 12 meses.",
      segment_label: "Segmento", segment_leve: "Vehículos livianos", segment_recreativo: "Recreativos", segment_pesado: "Pesados", segment_leve_hint: "Automóviles y similares (livianos).", segment_recreativo_hint: "ATV / UTV y recreativos.", segment_pesado_hint: "Camiones y buses.",
      variant_label: "Serie", variant_whole: "Automóviles y similares", variant_light: "Vehículos livianos + camionetas",
      variant_whole_hint: "Automóviles (sin golf ni ATV).",
      variant_light_hint: "Automóviles y camionetas livianas.",
      variant_empty: "Sin datos para esta serie todavía.",
      nav_models: "Marcas", page_models: "Marcas y modelos — Paraguay EV Market",
      models_badge: "Marca · modelo · motorización",
      models_title: "Ventas por marca, modelo y motorización",
      models_empty: "Todavía no hay detalle por marca y modelo.",
      models_empty_filter: "Sin filas para estos filtros.",
      models_period: "Mes", models_col_brand: "Marca", models_col_model: "Modelo", models_col_pt: "Motorización",
      models_view_general: "Totales", models_view_brand: "Por marca", models_view_model: "Por modelo",
      models_all_brands: "Todas las marcas", models_all_models: "Todos los modelos",
      models_rows: "{n} filas", models_foot: "Fuente: Aduana Nacional del Paraguay · detalle por marca y modelo (livianos y camionetas).",
      card_models: "Marcas y modelos", card_models_desc: "Volúmenes por marca, modelo y motorización (BEV / PHEV + REEV / HEV / ICE).",

      vol_rankings_title: "Top marcas y modelos",
      vol_top_brands: "Top 20 marcas",
      vol_top_brands_20: "Top 20 marcas",
      vol_top_brands_all: "Todas las marcas",
      vol_filter_on: "Filtro: {items}", vol_filter_clear: "Quitar filtro",
      vol_top_models: "Top 20 modelos",
      vol_top_models_20: "Top 20 modelos",
      vol_top_models_all: "Todos los modelos",
      vol_top_20: "Top 20",
      vol_top_all: "Todas",
      vol_top_limit_aria: "Cantidad del ranking", vol_top_limit_brands_aria: "Cantidad del ranking de marcas", vol_top_limit_models_aria: "Cantidad del ranking de modelos",
      vol_editions: "Ediciones",
      vol_edition_none: "Sin edición",
      vol_period_month: "Mes",
      vol_period_year: "Año",
      vol_period_ytd: "YTD",
      vol_month_label: "Mes",
      vol_year_label: "Año",
      vol_picker_brands: "Marcas",
      vol_picker_models: "Modelos",
      vol_picker_clear: "Limpiar", vol_picker_search_brands: "Buscar marca", vol_picker_search_models: "Buscar modelo", vol_picker_no_results: "Sin resultados",
      vol_picker_brands_aria: "Filtrar marcas",
      vol_picker_models_aria: "Filtrar modelos",
      vol_showing_n: "Mostrando {n}",
      hl_plug: "Enchufables (BEV + PHEV)", hl_bev: "100% eléctricos (BEV)", hl_phev: "Híbridos enchufables (PHEV + REEV)", hl_nonplug: "Híbridos no enchufables (HEV + mild)", hl_ice: "Combustión", hl_cut_new: "0 km", hl_cut_all: "Nuevos y usados", hl_cut_used: "Usados", hl_aria: "Resumen por motorización", plug_short: "Enchufables", share_view_all: "Todas", share_view_bev: "Solo BEV", share_view_aria: "Líneas del gráfico", map_foot: "El mapa muestra {sites} de {allSites} ubicaciones y {plugs} de {allPlugs} conectores DC", map_no_filter: "sin filtro", n_connectors: "{n} conectores DC", card_chargers_counts: "{sites} puntos de carga públicos con {plugs} conectores DC. PlugShare, 2 oct 2026.", hl_vs: "vs", hl_delta_title: "Cambio en la participación (puntos porcentuales) y en unidades frente a los mismos meses del año anterior.", home_cutoff: "Datos hasta {period}", home_chargers_stat: "{sites} puntos de carga públicos · {plugs} conectores DC", home_chargers_link: "Ver cargadores →", home_bp_title: "Participación BEV y PHEV + REEV, últimos 12 meses", home_bp_view_plug: "BEV y PHEV + REEV", home_bp_view_hev: "+ Híbridos no enchufables", home_bp_title_hev: "Participación BEV, PHEV + REEV y HEV, últimos 12 meses", home_bp_note_hev: "{period}: BEV {bev} · PHEV + REEV {phev} · HEV + mild {hev} (vs {pbev} · {pphev} · {phhev} en {prevPeriod}).", home_bp_note: "{period}: BEV {bev} · PHEV + REEV {phev} (vs {pbev} · {pphev} en {prevPeriod}).", home_share_link: "Ver participación completa →", home_top_bev: "Top 5 BEV", home_top_phev: "Top 5 híbridos enchufables (PHEV + REEV)", home_top_nonplug: "Top 5 híbridos no enchufables", home_top_link: "Ver ranking completo →", home_top_aria: "Modelos más importados", home_error: "No se pudo cargar el resumen.", cv_band_lt50: "menos de 50 kW", cv_unknown: "desconocida", cv_active: "activo", cv_active_private: "activo (residencial/privado)", cv_active_restricted: "activo (restringido)", cv_soon: "próximamente", cv_soon_restricted: "próximamente (restringido)", cv_maint: "en mantenimiento", cv_partial_maint: "parcialmente en mantenimiento",
      vol_pt_all: "Todos",
      vol_pt_plugin: "Híbridos enchufables (PHEV + REEV)",
      vol_pt_hev: "Híbridos no enchufables (HEV + mild)",
      vol_pt_banner_bev: "Solo vehículos 100% eléctricos.",
      vol_pt_banner_plugin: "Híbridos enchufables (PHEV + REEV), incluidos los de autonomía extendida.",
      vol_pt_banner_hev: "Híbridos no enchufables (HEV + mild): HEV y mild (híbrido leve). No se enchufan.",
      vol_cond_aria: "Condición",
      vol_cond_all: "Todos",
      vol_cond_nuevo: "Nuevo",
      vol_cond_usado: "Usado",
      vol_lv_empty: "Sin detalle por marca y modelo para este período.",
      vol_rank_foot: "Fuente: Aduana Nacional del Paraguay · detalle por marca y modelo (livianos y camionetas).",
      nuevos_label: "Nuevos y usados", nuevos_banner: "Solo 0 km",
      nuevos_hint: "Incluir vehículos nuevos y usados (desactiva el filtro Solo 0 km).",
      nuevos_only_note: "Solo vehículos 0 km.",
      nuevos_derived_note: "Participación y volúmenes recalculados desde el detalle marca/modelo · solo 0 km.",
      nuevos_no_condicion: "No hay datos de 0 km / usado para aplicar el filtro.",
      nuevos_models_required: "Para filtrar solo 0 km hace falta el detalle marca/modelo.",
      nuevos_rank_foot: "Fuente: Aduana Nacional del Paraguay · detalle por marca y modelo · solo 0 km.",
      next_models: "Marcas →", prev_models: "← Marcas"
    },
    pt: {
      period_aria: "Período dos dados", period_ytd: "Acumulado do ano (YTD)", period_month: "Último mês", period_vs: "vs {prev}", period_ytd_hint: "Janeiro até o último mês com dados.",
      hl_delta_title_month: "Mudança em relação ao mês anterior: unidades (e %) e participação em pontos percentuais.", list_delta_title: "Unidades em relação ao mês anterior",
      month_lists_error: "Não foi possível carregar os modelos do mês.",
      pie_title: "Composição dos eletrificados", pie_lead: "Participação sobre o total de eletrificados (BEV + PHEV + HEV), não sobre o mercado total.", pie_center: "eletrificados", pie_aria: "Gráfico de pizza da composição dos eletrificados", pie_total: "Total de eletrificados", pie_share: "Participação",
      pt_phev: "Híbridos plug-in (PHEV + REEV)", pt_phev_short: "PHEV + REEV", reev_note: "REEV (elétricos de autonomia estendida) incluídos: {models}.",
      language: "Idioma", lang_es: "Español (Paraguay)", lang_pt: "Português (Brasil)", lang_en: "English (Estados Unidos)", loading: "Carregando…", spanish: "Español", portuguese: "Português", english: "English",
      nav_home: "Início", nav_share: "Participação", nav_volumes: "Volumes", nav_models: "Marcas", nav_trajectories: "Trajetórias", nav_chargers: "Carregadores", chargers_sub_aria: "Carregadores", chargers_sub_current: "Rede atual", chargers_sub_history: "Dados históricos", nav_vehicles: "Veículos", nav_mercado: "Mercado", nav_marcas: "Marcas e modelos", nav_carga: "Recarga", nav_datos: "Dados e método",
      theme_dark: "Escuro", theme_light: "Claro", theme_aria: "Alterar tema", primary_nav: "Principal", page_home: "Paraguay EV Market — importações", page_share: "Participação — Paraguay EV Market", page_volumes: "Volumes — Paraguay EV Market", page_chargers: "Carregadores DC — Paraguay EV Market", page_trajectories: "Trajetórias — Paraguay EV Market", prev_home: "← Início", next_volumes: "Volumes →", prev_share: "← Participação", next_home: "Início", prev_volumes: "← Volumes", next_chargers: "Carregadores →", next_trajectories: "Trajetórias →", prev_trajectories: "← Trajetórias",
      
      page_mercado: "Mercado — Paraguay EV Market", page_marcas: "Marcas e modelos — Paraguay EV Market", page_datos: "Dados e método — Paraguay EV Market",
      mercado_title: "Mercado",
      mercado_share_title: "Participação mensal",
      mercado_vol_title: "Unidades por mês", mercado_annual_title: "Comparação por ano", annual_vs: "comparado com {prev}",
      mm_title: "Marcas e modelos",
      mm_search: "Buscar marca ou modelo", mm_search_aria: "Buscar em marcas e modelos",
      mm_brand_table: "Marcas",
      mild_col: "mild", mm_pct_total: "% do total", mm_filters_show: "Alterar", mm_filters_hide: "Ocultar", mm_filters: "Filtros", share_view_elec: "Sem combustão", share_view_ice: "Com combustão", carga_networks_title: "Conectores por rede", chart_scroll_hint: "Deslize para ver mais redes →", kpi_ops_sub: "redes com pontos públicos", kpi_connectors: "Conectores", kpi_pub_points_sub: "locais DC abertos e em funcionamento", kpi_pub_points: "Pontos de recarga públicos", kpi_growth: "Crescimento", unit_one: "unidade", unit_connectors_one: "conector", unit_connectors: "conectores", unit_sites_one: "local", unit_sites: "locais", popup_plugshare: "Ver no PlugShare", popup_kw_unknown: "kW não informado", popup_power: "Potência máx.", datos_def_gbt_adapter: "Adaptador GB/T: alguns locais oferecem um adaptador para carros GB/T. Um adaptador não é um conector: não entra nos conectores nem nos totais e aparece à parte («+ N locais com adaptador GB/T»).", gbt_adapter_series: "GB/T (adaptador)", gbt_adapter_hover_one: "+ {n} adaptador", gbt_adapter_short: "adapt.", gbt_adapter_hover: "+ {n} adaptadores", gbt_adapter_text: "GB/T com adaptador", kpi_gbt_adapter_one: "+ 1 local com adaptador GB/T", kpi_gbt_adapter: "+ {n} locais com adaptador GB/T", datos_def_access: "Recarga, Público: locais de acesso público e em funcionamento (sem os que estão em manutenção, parcialmente em manutenção ou por abrir). Público e restrito: todo o inventário, incluindo os restritos e os residenciais/privados.", kpi_ops_sub_all: "redes com pontos de recarga", kpi_growth_na: "sem dado comparável", kpi_growth_sub_all: "vs. total do levantamento de {period}", kpi_points_sub_all: "locais DC com qualquer acesso e status", kpi_points: "Pontos de recarga", access_mode_all: "Público e restrito", access_mode_public: "Público", kpi_growth_sub: "vs. levantamento de {period}", carga_sites_foot: "{sites} locais em {nets} redes", carga_sites_axis: "Locais", carga_sites_title: "Locais de recarga por rede", carga_search: "Buscar nome, cidade ou rede", datos_file_hist_summary: "Histórico de carregadores por relatório (CSV)", datos_file_hist_points: "Histórico de carregadores por local (CSV)", datos_files_note: "O arquivo de totais traz mais de uma série. O site usa só a de veículos leves (segmento leve) e nunca soma uma série com outra.", datos_def_ice: "Combustão (ICE): o resto, ou seja, o total menos BEV, PHEV + REEV, HEV e mild.", datos_def_light: "Veículos leves: automóveis e caminhonetes leves. Não inclui caminhões, ônibus nem recreativos.", datos_def_share: "Participação: percentual sobre o total de veículos leves do mesmo mês ou período.", datos_def_model: "Modelo: marca + modelo + motorização. O mesmo nome a combustão e elétrico são dois modelos. As versões aparecem ao tocar o modelo.", datos_src_aduana: "Veículos: importações registradas pela Aduana Nacional do Paraguai (dados abertos), unidades por mês.", datos_src_hist: "Histórico de carregadores: relatórios periódicos publicados entre jan. 2024 e mar. 2025, lidos tal como foram impressos, mais nossos próprios levantamentos com data. Os meses sem corte não são estimados.", datos_src_growth: "Crescimento dos pontos de recarga: a base é o relatório de mar. 2025, um levantamento diferente do inventário atual, então a comparação é aproximada. Em «Público» conta só os locais que o relatório marcava em funcionamento; em «Público e restrito», todos os que listava. As próximas comparações usarão nossos próprios levantamentos.",
      datos_title: "Dados e método", datos_lead: "De onde saem os números, o que cada sigla significa e a tabela mensal completa.",
      datos_files: "Arquivos", datos_file_market: "Totais mensais (CSV)", datos_file_models: "Marcas e modelos (CSV)", datos_file_chargers: "Carregadores DC (CSV)", datos_file_summary: "Resumo do Início (JSON)",
      datos_defs: "Definições",
      datos_def_bev: "BEV: carro 100% elétrico. Carrega com um cabo.",
      datos_def_phev: "Híbridos plug-in (PHEV + REEV): têm bateria e motor a combustão, e são carregados com um cabo. Incluem os REEV (elétricos de autonomia estendida), em que o motor a combustão serve sobretudo para gerar eletricidade.",
      datos_def_hev: "HEV: híbrido não plug-in. A bateria é carregada pelo motor e nas frenagens; não tem tomada.",
      datos_def_mild: "mild (híbrido leve): uma bateria pequena auxilia o motor. Nos dados é contado separado dos HEV; juntos formam os híbridos não plug-in (HEV + mild).",
      datos_def_0km: "0 km: o site mostra por padrão só veículos novos. O interruptor «Novos e usados» soma também os usados.",
      datos_def_plug: "Recarregável: BEV + PHEV + REEV, os que carregam com um cabo.",
      datos_source_title: "Fonte e corte",
      datos_cutoff: "Veículos até {period}.",
      datos_chargers_src: "Carregadores: PlugShare, atualização 2 out. 2026.",
      datos_table: "Tabela mensal: unidades e percentuais",
      datos_proj: "A linha tracejada das trajetórias prolonga o que já foi observado. É ilustrativa, não uma previsão.",
      carga_table_toggle: "Locais",
      card_mercado: "Mercado",
      card_marcas: "Marcas e modelos",
      card_datos: "Dados e método",
      home_title: "Mercado híbrido / elétrico no Paraguai", home_lead: "Importações mensais de veículos no Paraguai: elétricos a bateria (BEV), híbridos plug-in (PHEV + REEV), híbridos não plug-in (HEV + mild) e combustão (ICE).", explore: "Explorar", card_share: "Participação (%)", card_volumes: "Volumes (unidades)", card_chargers: "Carregadores DC", card_chargers_desc: "PlugShare, 2 out. 2026.", latest_breakdown: "Último mês — detalhamento", home_yty_badge: "Últimos 12 meses", home_yty_title: "Participação mensal, últimos 12 meses", source_aduana: "Dados: Aduana Nacional do Paraguai.", data_badge: "Aduana PY · dados abertos", share_badge: "Trajetória · %", volumes_badge: "Unidades absolutas", others_mild: "mild (híbrido leve)", inspired: "Inspirado no espírito da", not_clone: "— não é um clone.", source_plugshare: "Dados: PlugShare · atualização 2 out. 2026.", last_month: "Último mês", ytd_total: "Total do ano", units_hs: "unidades",
      share_title: "Participação por tipo de motorização", share_axis: "% do total", share_axis_elec: "% sem ICE", share_axis_ice: "% ICE", share_axis_elec_short: "% sem ICE", share_axis_ice_short: "ICE %", share_of_total: "do total", month: "Mês", exact_pct: "Tabela — percentuais exatos", ice_formula: "ICE: o resto do total. Ver <a href='datos.html#definiciones'>Dados e método</a>",
      elec_view_all: "Todos sem ICE", elec_view_hev: "Híbridos não plug-in (HEV + mild)", elec_view_hev_banner: "Híbridos não plug-in (HEV + mild): HEV e mild (híbrido leve). Não usam tomada.", elec_view_aria: "Visão dos eletrificados",
      volumes_title: "Volumes: recarregáveis, híbridos e combustão", electrified: "Recarregáveis e híbridos (sem ICE)", all_categories: "Todas as categorias (+ ICE)", units_categories: "Unidades (categorias)", units_no_ice: "Unidades (sem ICE)", exact_units_pct: "Tabela — unidades e percentuais exatos", includes_new_used: "Inclui veículos novos e usados.",
      chargers_title: "Carregadores DC no Paraguai", chargers_badge: "PlugShare · atualização 2 out. 2026", dc_only: "Somente DC", map: "Mapa", access: "Acesso", all: "Todos", public: "Público", restricted: "Restrito", private: "Residencial/privado", power_band: "Faixa kW", all_bands: "Todas", breakdown: "Detalhamento", table: "Tabela", map_aria: "Mapa de carregadores DC", showing: "Exibindo", locations: "locais", power_estimated: "potência estimada quando não há valor publicado", operators: "Operadoras", network: "Rede", power: "Potência", not_published: "Não publicado", from_locations: "de {n} locais", by_power: "Por faixa de potência", by_status: "Por status", top_operators: "Principais operadoras", name: "Nome", city: "Cidade", dept: "Dept.", plugs_short: "Conectores", max_kw: "kW máx.", band: "Faixa", kw_source: "Origem do kW", status: "Status", access_col: "Acesso", no_value: "—", plugshare_link: "PlugShare →", connector_chart_title: "Conectores CCS vs GB/T", connector_chart_foot: "com o filtro atual", network_pie_title: "Quantidade de carregadores DC por rede de carga", network_bar_title: "Tipos e quantidade de conectores DC por rede de carga",  network_chart_foot: "ordenado pela quantidade de carregadores · filtro do mapa", n_chargers: "N.º de carregadores", unknown_operator: "Não informado", no_network: "Sem rede", public_inventory: "Dados: PlugShare · atualização 2 out. 2026.", chargers_history_title: "Histórico", history_other_networks: "Outras", app_label: "App", app_other: "Sem app registrado", carga_apps_title: "Quantos carregadores estão disponíveis em cada app de recarga?", carga_apps_networks: "Redes que usam este app", carga_apps_networks_none: "Redes sem app registrado", app_download: "Baixar", app_website: "Site da plataforma", app_badge_ios: "Baixar na App Store", app_badge_android: "Disponível no Google Play", app_detail_close: "Fechar", carga_apps_lead: "App com que se libera a recarga em cada local. O app pode ser de outra rede (por exemplo, a Automotor usa o app EverGo).", carga_apps_foot: "{withApp} de {sites} locais com app registrado", chargers_history_series: "Locais", chargers_history_networks_title: "Por rede", chargers_history_networks_axis: "Gráfico de redes", units: "unidades", total: "Total", electrified_short: "Eletrificados", source_error: "Não foi possível carregar",
      traj_badge: "Tendência", traj_title: "Trajetórias de adoção", traj_disclaimer: "A linha tracejada prolonga a tendência observada. É ilustrativa, não uma previsão.", traj_extra_title: "Projeção: participação BEV / PHEV + REEV / HEV / ICE", traj_ttm_title: "Participação acumulada 12 meses", traj_axis_share: "% do total (ajustado)", traj_ttm_axis: "Acumulado 12 meses", traj_ttm_axis_partial: "Acumulado (menos de 12 meses)", traj_fit: "ajuste", traj_proj: "projeção", traj_window: "janela", traj_months_short: "meses", traj_observed: "Observado", traj_ttm_partial_label: "Menos de 12 meses disponíveis", traj_ttm_full_label: "Acumulado 12 meses", traj_available: "disponíveis", card_traj: "Trajetórias", card_traj_desc: "Projeção ilustrativa e participação acumulada de 12 meses.",
      segment_label: "Segmento", segment_leve: "Veículos leves", segment_recreativo: "Recreativos", segment_pesado: "Pesados", segment_leve_hint: "Automóveis e similares (leves).", segment_recreativo_hint: "ATV / UTV e recreativos.", segment_pesado_hint: "Caminhões e ônibus.",
      variant_label: "Série", variant_whole: "Automóveis e similares", variant_light: "Veículos leves + picapes",
      variant_whole_hint: "Automóveis (sem golf nem ATV).",
      variant_light_hint: "Automóveis e picapes leves.",
      variant_empty: "Ainda sem dados para esta série.",
      nav_models: "Marcas", page_models: "Marcas e modelos — Paraguay EV Market",
      models_badge: "Marca · modelo · motorização",
      models_title: "Vendas por marca, modelo e motorização",
      models_empty: "Ainda não há detalhe por marca e modelo.",
      models_empty_filter: "Sem linhas para estes filtros.",
      models_period: "Mês", models_col_brand: "Marca", models_col_model: "Modelo", models_col_pt: "Motorização",
      models_view_general: "Totais", models_view_brand: "Por marca", models_view_model: "Por modelo",
      models_all_brands: "Todas as marcas", models_all_models: "Todos os modelos",
      models_rows: "{n} linhas", models_foot: "Fonte: Aduana Nacional do Paraguai · detalhe por marca e modelo (leves e picapes).",
      card_models: "Marcas e modelos", card_models_desc: "Volumes por marca, modelo e motorização (BEV / PHEV + REEV / HEV / ICE).",

      vol_rankings_title: "Top marcas e modelos",
      vol_top_brands: "Top 20 marcas",
      vol_top_brands_20: "Top 20 marcas",
      vol_top_brands_all: "Todas as marcas",
      vol_filter_on: "Filtro: {items}", vol_filter_clear: "Remover filtro",
      vol_top_models: "Top 20 modelos",
      vol_top_models_20: "Top 20 modelos",
      vol_top_models_all: "Todos os modelos",
      vol_top_20: "Top 20",
      vol_top_all: "Todas",
      vol_top_limit_aria: "Tamanho do ranking", vol_top_limit_brands_aria: "Tamanho do ranking de marcas", vol_top_limit_models_aria: "Tamanho do ranking de modelos",
      vol_editions: "Edições",
      vol_edition_none: "Sem edição",
      vol_period_month: "Mês",
      vol_period_year: "Ano",
      vol_period_ytd: "YTD",
      vol_month_label: "Mês",
      vol_year_label: "Ano",
      vol_picker_brands: "Marcas",
      vol_picker_models: "Modelos",
      vol_picker_clear: "Limpar", vol_picker_search_brands: "Buscar marca", vol_picker_search_models: "Buscar modelo", vol_picker_no_results: "Sem resultados",
      vol_picker_brands_aria: "Filtrar marcas",
      vol_picker_models_aria: "Filtrar modelos",
      vol_showing_n: "Mostrando {n}",
      hl_plug: "Recarregáveis (BEV + PHEV)", hl_bev: "100% elétricos (BEV)", hl_phev: "Híbridos plug-in (PHEV + REEV)", hl_nonplug: "Híbridos não plug-in (HEV + mild)", hl_ice: "Combustão", hl_cut_new: "0 km", hl_cut_all: "Novos e usados", hl_cut_used: "Usados", hl_aria: "Resumo por motorização", plug_short: "Recarregáveis", share_view_all: "Todas", share_view_bev: "Só BEV", share_view_aria: "Linhas do gráfico", map_foot: "O mapa mostra {sites} de {allSites} locais e {plugs} de {allPlugs} conectores DC", map_no_filter: "sem filtro", n_connectors: "{n} conectores DC", card_chargers_counts: "{sites} pontos de recarga públicos com {plugs} conectores DC. PlugShare, 2 out. 2026.", hl_vs: "vs", hl_delta_title: "Variação da participação (pontos percentuais) e das unidades frente aos mesmos meses do ano anterior.", home_cutoff: "Dados até {period}", home_chargers_stat: "{sites} pontos de recarga públicos · {plugs} conectores DC", home_chargers_link: "Ver carregadores →", home_bp_title: "Participação BEV e PHEV + REEV, últimos 12 meses", home_bp_view_plug: "BEV e PHEV + REEV", home_bp_view_hev: "+ Híbridos não plug-in", home_bp_title_hev: "Participação BEV, PHEV + REEV e HEV, últimos 12 meses", home_bp_note_hev: "{period}: BEV {bev} · PHEV + REEV {phev} · HEV + mild {hev} (vs {pbev} · {pphev} · {phhev} em {prevPeriod}).", home_bp_note: "{period}: BEV {bev} · PHEV + REEV {phev} (vs {pbev} · {pphev} em {prevPeriod}).", home_share_link: "Ver participação completa →", home_top_bev: "Top 5 BEV", home_top_phev: "Top 5 híbridos plug-in (PHEV + REEV)", home_top_nonplug: "Top 5 híbridos não plug-in", home_top_link: "Ver ranking completo →", home_top_aria: "Modelos mais importados", home_error: "Não foi possível carregar o resumo.", cv_band_lt50: "abaixo de 50 kW", cv_unknown: "desconhecida", cv_active: "ativo", cv_active_private: "ativo (residencial/privado)", cv_active_restricted: "ativo (restrito)", cv_soon: "em breve", cv_soon_restricted: "em breve (restrito)", cv_maint: "em manutenção", cv_partial_maint: "parcialmente em manutenção",
      vol_pt_all: "Todos",
      vol_pt_plugin: "Híbridos plug-in (PHEV + REEV)",
      vol_pt_hev: "Híbridos não plug-in (HEV + mild)",
      vol_pt_banner_bev: "Só veículos 100% elétricos.",
      vol_pt_banner_plugin: "Híbridos plug-in (PHEV + REEV), incluindo os de autonomia estendida.",
      vol_pt_banner_hev: "Híbridos não plug-in (HEV + mild): HEV e mild (híbrido leve). Não usam tomada.",
      vol_cond_aria: "Condição",
      vol_cond_all: "Todos",
      vol_cond_nuevo: "Novo",
      vol_cond_usado: "Usado",
      vol_lv_empty: "Sem detalhe por marca e modelo para este período.",
      vol_rank_foot: "Fonte: Aduana Nacional do Paraguai · detalhe por marca e modelo (leves e picapes).",
      nuevos_label: "Novos e usados", nuevos_banner: "Só 0 km",
      nuevos_hint: "Incluir veículos novos e usados (desativa o filtro Só 0 km).",
      nuevos_only_note: "Só veículos 0 km.",
      nuevos_derived_note: "Participação e volumes recalculados a partir do detalhe marca/modelo · só 0 km.",
      nuevos_no_condicion: "Não há dados de 0 km / usado para aplicar o filtro.",
      nuevos_models_required: "Para filtrar só 0 km é preciso o detalhe marca/modelo.",
      nuevos_rank_foot: "Fonte: Aduana Nacional do Paraguai · detalhe por marca e modelo · só 0 km.",
      next_models: "Marcas →", prev_models: "← Marcas"
    },
    en: {
      period_aria: "Data period", period_ytd: "Year to date (YTD)", period_month: "Last month", period_vs: "vs {prev}", period_ytd_hint: "January through the latest month with data.",
      hl_delta_title_month: "Change vs the previous month: units (and %) and share in percentage points.", list_delta_title: "Units vs the previous month",
      month_lists_error: "Could not load the month's models.",
      pie_title: "Composition of electrified vehicles", pie_lead: "Share of all electrified vehicles (BEV + PHEV + HEV), not of the total market.", pie_center: "electrified", pie_aria: "Pie chart of the composition of electrified vehicles", pie_total: "Total electrified", pie_share: "Share",
      pt_phev: "Plug-in hybrids (PHEV + REEV)", pt_phev_short: "PHEV + REEV", reev_note: "REEVs (extended-range electric vehicles) included: {models}.",
      language: "Language", lang_es: "Spanish (Paraguay)", lang_pt: "Portuguese (Brazil)", lang_en: "English (United States)", spanish: "Español", portuguese: "Português", english: "English",
      nav_home: "Home", nav_share: "Share", nav_volumes: "Volumes", nav_models: "Brands", nav_trajectories: "Trajectories", nav_chargers: "Chargers", chargers_sub_aria: "Chargers", chargers_sub_current: "Current network", chargers_sub_history: "Historical data", nav_vehicles: "Vehicles", nav_mercado: "Market", nav_marcas: "Brands and models", nav_carga: "Charging", nav_datos: "Data and method", theme_dark: "Dark", theme_light: "Light", theme_aria: "Change theme", primary_nav: "Main", page_home: "Paraguay EV Market — imports", page_share: "Share — Paraguay EV Market", page_volumes: "Volumes — Paraguay EV Market", page_chargers: "DC chargers — Paraguay EV Market", page_trajectories: "Trajectories — Paraguay EV Market", prev_home: "← Home", next_volumes: "Volumes →", prev_share: "← Share", next_home: "Home", prev_volumes: "← Volumes", next_chargers: "Chargers →", next_trajectories: "Trajectories →", prev_trajectories: "← Trajectories",
      language: "Language", loading: "Loading…", spanish: "Español", portuguese: "Português", english: "English",
      
      page_mercado: "Market — Paraguay EV Market", page_marcas: "Brands and models — Paraguay EV Market", page_datos: "Data and method — Paraguay EV Market",
      mercado_title: "Market",
      mercado_share_title: "Monthly share",
      mercado_vol_title: "Units per month", mercado_annual_title: "Year comparison", annual_vs: "compared with {prev}",
      mm_title: "Brands and models",
      mm_search: "Search brand or model", mm_search_aria: "Search brands and models",
      mm_brand_table: "Brands",
      mild_col: "mild", mm_pct_total: "% of total", mm_filters_show: "Change", mm_filters_hide: "Hide", mm_filters: "Filters", share_view_elec: "Without combustion", share_view_ice: "With combustion", carga_networks_title: "Connectors by network", chart_scroll_hint: "Swipe to see more networks →", kpi_ops_sub: "networks with public points", kpi_connectors: "Connectors", kpi_pub_points_sub: "open, working DC locations", kpi_pub_points: "Public charging points", kpi_growth: "Growth", unit_one: "unit", unit_connectors_one: "connector", unit_connectors: "connectors", unit_sites_one: "location", unit_sites: "locations", popup_plugshare: "View on PlugShare", popup_kw_unknown: "kW not reported", popup_power: "Max power", datos_def_gbt_adapter: "GB/T adapter: some locations offer an adapter for GB/T cars. An adapter is not a connector: it is not added to connectors or totals and is shown separately (“+ N locations with a GB/T adapter”).", gbt_adapter_series: "GB/T (adapter)", gbt_adapter_hover_one: "+ {n} adapter", gbt_adapter_short: "adapt.", gbt_adapter_hover: "+ {n} adapters", gbt_adapter_text: "GB/T via adapter", kpi_gbt_adapter_one: "+ 1 location with a GB/T adapter", kpi_gbt_adapter: "+ {n} locations with a GB/T adapter", datos_def_access: "Charging, Public: public-access locations that are working (excluding those under maintenance, partly under maintenance or not yet open). Public and restricted: the whole inventory, including restricted and residential/private locations.", kpi_ops_sub_all: "networks with charging points", kpi_growth_na: "no comparable data", kpi_growth_sub_all: "vs. {period} survey total", kpi_points_sub_all: "DC locations with any access and status", kpi_points: "Charging points", access_mode_all: "Public and restricted", access_mode_public: "Public", kpi_growth_sub: "vs. {period} survey", carga_sites_foot: "{sites} locations across {nets} networks", carga_sites_axis: "Locations", carga_sites_title: "Charging locations by network", carga_search: "Search name, city or network", datos_file_hist_summary: "Charger history by report (CSV)", datos_file_hist_points: "Charger history by location (CSV)", datos_files_note: "The totals file holds more than one series. The site uses only the light-vehicle one (light segment) and never adds one series to another.", datos_def_ice: "Combustion (ICE): the rest, that is the total minus BEV, PHEV + REEV, HEV and mild.", datos_def_light: "Light vehicles: cars and light pickups/SUVs. Trucks, buses and recreational vehicles are not included.", datos_def_share: "Share: percentage of all light vehicles in the same month or period.", datos_def_model: "Model: brand + model + powertrain. The same name as combustion and as electric counts as two models. Trims show when you tap the model.", datos_src_aduana: "Vehicles: imports recorded by Paraguay's National Customs (open data), units per month.", datos_src_hist: "Charger history: periodic reports published between Jan 2024 and Mar 2025, read as printed, plus our own dated surveys. Months without a cut are not estimated.", datos_src_growth: "Charging-point growth: the baseline is the Mar 2025 report, a different survey from the current inventory, so the comparison is approximate. “Public” counts only the locations the report marked as working; “Public and restricted” counts every location it listed. Future comparisons will use our own surveys.",
      datos_title: "Data and method", datos_lead: "Where the numbers come from, what each label means, and the full monthly table.",
      datos_files: "Files", datos_file_market: "Monthly totals (CSV)", datos_file_models: "Brands and models (CSV)", datos_file_chargers: "DC chargers (CSV)", datos_file_summary: "Home summary (JSON)",
      datos_defs: "Definitions",
      datos_def_bev: "BEV: a fully electric car. It charges with a cable.",
      datos_def_phev: "Plug-in hybrids (PHEV + REEV): they have a battery and a combustion engine, and they charge with a cable. This includes REEVs (extended-range electric vehicles), where the combustion engine mainly generates electricity.",
      datos_def_hev: "HEV: a non-plug-in hybrid. The battery is charged by the engine and when braking; there is no plug.",
      datos_def_mild: "mild (light hybrid): a small battery assists the engine. The data counts it apart from HEV; together they make up non-plug-in hybrids (HEV + mild).",
      datos_def_0km: "0 km: the site shows new vehicles only by default. The “New and used” switch adds used vehicles too.",
      datos_def_plug: "Plug-in: BEV + PHEV + REEV, the ones that charge with a cable.",
      datos_source_title: "Source and cutoff",
      datos_cutoff: "Vehicles through {period}.",
      datos_chargers_src: "Chargers: PlugShare, updated Oct 2, 2026.",
      datos_table: "Monthly table: units and shares",
      datos_proj: "The dashed line on the trajectories extends what has already been observed. It is illustrative, not a forecast.",
      carga_table_toggle: "Locations",
      card_mercado: "Market",
      card_marcas: "Brands and models",
      card_datos: "Data and method",
      home_title: "Hybrid / electric vehicle market in Paraguay", home_lead: "Monthly vehicle imports in Paraguay: battery-electric (BEV), plug-in hybrids (PHEV + REEV), non-plug-in hybrids (HEV + mild) and combustion (ICE).", explore: "Explore", card_share: "Share (%)", card_volumes: "Volumes (units)", card_chargers: "DC chargers", card_chargers_desc: "PlugShare, Oct 2, 2026.", latest_breakdown: "Latest month — breakdown", home_yty_badge: "Last 12 months", home_yty_title: "Monthly share, last 12 months", source_aduana: "Data: National Customs of Paraguay.", data_badge: "Paraguay Customs · open data", share_badge: "Trajectory · %", volumes_badge: "Absolute units", others_mild: "mild (light hybrid)", inspired: "Inspired by the spirit of", not_clone: "— not a clone.", source_plugshare: "Data: PlugShare · updated Oct 2, 2026.", inspired: "Inspired by the spirit of", not_clone: "— not a clone.", last_month: "Latest month", ytd_total: "Year-to-date total", units_hs: "units",
      share_title: "Share by powertrain", share_axis: "% of total", share_axis_elec: "% excl. ICE", share_axis_ice: "% ICE", share_axis_elec_short: "% excl. ICE", share_axis_ice_short: "ICE %", share_of_total: "of total", month: "Month", exact_pct: "Table — exact percentages", ice_formula: "ICE: the rest of the total. See <a href='datos.html#definiciones'>Data and method</a>",
      elec_view_all: "All except ICE", elec_view_hev: "Non-plug-in hybrids (HEV + mild)", elec_view_hev_banner: "Non-plug-in hybrids (HEV + mild): HEV and mild (light hybrid). They do not plug in.", elec_view_aria: "Electrified view",
      volumes_title: "Volumes: plug-ins, hybrids and combustion", electrified: "Plug-ins and hybrids (no ICE)", all_categories: "All categories (+ ICE)", units_categories: "Units (categories)", units_no_ice: "Units (excluding ICE)", exact_units_pct: "Table — exact units and percentages", includes_new_used: "Includes new and used vehicles.",
      chargers_title: "DC chargers in Paraguay", chargers_badge: "PlugShare · updated Oct 2, 2026", dc_only: "DC only", map: "Map", access: "Access", all: "All", public: "Public", restricted: "Restricted", private: "Residential/private", power_band: "Power range", all_bands: "All", breakdown: "Breakdown", table: "Table", map_aria: "Map of DC chargers", showing: "Showing", locations: "locations", power_estimated: "power estimated when no published value is available", operators: "Operators", network: "Network", power: "Power", not_published: "Not published", from_locations: "of {n} locations", by_power: "By power range", by_status: "By status", top_operators: "Top operators", name: "Name", city: "City", dept: "Dept.", plugs_short: "Connectors", max_kw: "Max kW", band: "Range", kw_source: "Power source", status: "Status", access_col: "Access", no_value: "—", plugshare_link: "PlugShare →",  connector_chart_title: "CCS vs GB/T connectors", connector_chart_foot: "with the current filter", network_pie_title: "DC charger count by charging network", network_bar_title: "DC connector types and counts by charging network",  network_chart_foot: "sorted by charger count · map filter", n_chargers: "No. of chargers", unknown_operator: "Not reported", no_network: "No network", public_inventory: "Data: PlugShare · updated Oct 2, 2026.", chargers_history_title: "History", history_other_networks: "Other", app_label: "App", app_other: "No app recorded", carga_apps_title: "How many chargers are available in each charging app?", carga_apps_networks: "Networks that use this app", carga_apps_networks_none: "Networks with no app recorded", app_download: "Download", app_website: "Platform website", app_badge_ios: "Download on the App Store", app_badge_android: "Get it on Google Play", app_detail_close: "Close", carga_apps_lead: "The app used to start charging at each location. It can belong to another network (for example, Automotor uses the EverGo app).", carga_apps_foot: "{withApp} of {sites} locations with an app recorded", chargers_history_series: "Sites", chargers_history_networks_title: "By network", chargers_history_networks_axis: "Network chart", units: "units", total: "Total", electrified_short: "Electrified", source_error: "Could not load",
      traj_badge: "Trend", traj_title: "Adoption trajectories", traj_disclaimer: "The dashed line extends the observed trend. It is illustrative, not a forecast.", traj_extra_title: "Projection: BEV / PHEV + REEV / HEV / ICE share", traj_ttm_title: "12-month accumulated share", traj_axis_share: "% of total (fitted)", traj_ttm_axis: "12-month accumulated", traj_ttm_axis_partial: "Accumulated (under 12 months)", traj_fit: "fit", traj_proj: "projection", traj_window: "window", traj_months_short: "months", traj_observed: "Observed", traj_ttm_partial_label: "Under 12 months available", traj_ttm_full_label: "12-month accumulated", traj_available: "available", card_traj: "Trajectories", card_traj_desc: "Illustrative projection and 12-month accumulated share.",
      segment_label: "Segment", segment_leve: "Light vehicles", segment_recreativo: "Recreational", segment_pesado: "Heavy", segment_leve_hint: "Passenger cars and similar (light).", segment_recreativo_hint: "ATV / UTV and recreational.", segment_pesado_hint: "Trucks and buses.",
      variant_label: "Series", variant_whole: "Passenger cars", variant_light: "Light vehicles + pickups",
      variant_whole_hint: "Passenger cars (no golf carts or ATVs).",
      variant_light_hint: "Passenger cars and light pickups.",
      variant_empty: "No data for this series yet.",
      nav_models: "Brands", page_models: "Brands & models — Paraguay EV Market",
      models_badge: "Brand · model · powertrain",
      models_title: "Sales by brand, model and powertrain",
      models_empty: "Brand and model detail is not available yet.",
      models_empty_filter: "No rows for these filters.",
      models_period: "Month", models_col_brand: "Brand", models_col_model: "Model", models_col_pt: "Powertrain",
      models_view_general: "Totals", models_view_brand: "By brand", models_view_model: "By model",
      models_all_brands: "All brands", models_all_models: "All models",
      models_rows: "{n} rows", models_foot: "Source: Paraguay Customs · brand and model detail (light vehicles and pickups).",
      card_models: "Brands & models", card_models_desc: "Volumes by brand, model and powertrain (BEV / PHEV + REEV / HEV / ICE).",

      vol_rankings_title: "Top brands and models",
      vol_top_brands: "Top 20 brands",
      vol_top_brands_20: "Top 20 brands",
      vol_top_brands_all: "All brands",
      vol_filter_on: "Filter: {items}", vol_filter_clear: "Clear filter",
      vol_top_models: "Top 20 models",
      vol_top_models_20: "Top 20 models",
      vol_top_models_all: "All models",
      vol_top_20: "Top 20",
      vol_top_all: "All",
      vol_top_limit_aria: "Ranking size", vol_top_limit_brands_aria: "Brand ranking size", vol_top_limit_models_aria: "Model ranking size",
      vol_editions: "Editions",
      vol_edition_none: "No edition",
      vol_period_month: "Month",
      vol_period_year: "Year",
      vol_period_ytd: "YTD",
      vol_month_label: "Month",
      vol_year_label: "Year",
      vol_picker_brands: "Brands",
      vol_picker_models: "Models",
      vol_picker_clear: "Clear", vol_picker_search_brands: "Search brand", vol_picker_search_models: "Search model", vol_picker_no_results: "No results",
      vol_picker_brands_aria: "Filter brands",
      vol_picker_models_aria: "Filter models",
      vol_showing_n: "Showing {n}",
      hl_plug: "Plug-in (BEV + PHEV)", hl_bev: "Fully electric (BEV)", hl_phev: "Plug-in hybrids (PHEV + REEV)", hl_nonplug: "Non-plug-in hybrids (HEV + mild)", hl_ice: "Combustion", hl_cut_new: "0 km", hl_cut_all: "New and used", hl_cut_used: "Used", hl_aria: "Summary by powertrain", plug_short: "Plug-in", share_view_all: "All", share_view_bev: "BEV only", share_view_aria: "Chart lines", map_foot: "The map shows {sites} of {allSites} locations and {plugs} of {allPlugs} DC connectors", map_no_filter: "no filter", n_connectors: "{n} DC connectors", card_chargers_counts: "{sites} public charging points with {plugs} DC connectors. PlugShare, Oct 2, 2026.", hl_vs: "vs", hl_delta_title: "Change in share (percentage points) and in units vs the same months of the previous year.", home_cutoff: "Data through {period}", home_chargers_stat: "{sites} public charging points · {plugs} DC connectors", home_chargers_link: "See chargers →", home_bp_title: "BEV and PHEV + REEV share, last 12 months", home_bp_view_plug: "BEV and PHEV + REEV", home_bp_view_hev: "+ Non-plug-in hybrids", home_bp_title_hev: "BEV, PHEV + REEV and HEV share, last 12 months", home_bp_note_hev: "{period}: BEV {bev} · PHEV + REEV {phev} · HEV + mild {hev} (vs {pbev} · {pphev} · {phhev} in {prevPeriod}).", home_bp_note: "{period}: BEV {bev} · PHEV + REEV {phev} (vs {pbev} · {pphev} in {prevPeriod}).", home_share_link: "See full share chart →", home_top_bev: "Top 5 BEV", home_top_phev: "Top 5 plug-in hybrids (PHEV + REEV)", home_top_nonplug: "Top 5 non-plug-in hybrids", home_top_link: "See full ranking →", home_top_aria: "Most imported models", home_error: "Could not load the summary.", cv_band_lt50: "under 50 kW", cv_unknown: "unknown", cv_active: "active", cv_active_private: "active (residential/private)", cv_active_restricted: "active (restricted)", cv_soon: "coming soon", cv_soon_restricted: "coming soon (restricted)", cv_maint: "under maintenance", cv_partial_maint: "partially under maintenance",
      vol_pt_all: "All",
      vol_pt_plugin: "Plug-in hybrids (PHEV + REEV)",
      vol_pt_hev: "Non-plug-in hybrids (HEV + mild)",
      vol_pt_banner_bev: "100% electric vehicles only.",
      vol_pt_banner_plugin: "Plug-in hybrids (PHEV + REEV), including extended-range ones.",
      vol_pt_banner_hev: "Non-plug-in hybrids (HEV + mild): HEV and mild (light hybrid). They do not plug in.",
      vol_cond_aria: "Condition",
      vol_cond_all: "All",
      vol_cond_nuevo: "New",
      vol_cond_usado: "Used",
      vol_lv_empty: "No brand and model detail for this period.",
      vol_rank_foot: "Source: Paraguay Customs · brand and model detail (light vehicles and pickups).",
      nuevos_label: "New and used", nuevos_banner: "0 km only",
      nuevos_hint: "Include new and used vehicles (turns off the 0 km only filter).",
      nuevos_only_note: "0 km vehicles only.",
      nuevos_derived_note: "Share and volumes recomputed from brand/model detail · 0 km only.",
      nuevos_no_condicion: "No new/used data available for this filter.",
      nuevos_models_required: "Brand/model detail is required to filter 0 km vehicles only.",
      nuevos_rank_foot: "Source: Paraguay Customs · brand and model detail · 0 km only.",
      next_models: "Brands →", prev_models: "← Brands"
    }
  };
  let current = "es";
  // Plotly date axes and hovers follow the UI language (default Plotly locale is English).
  const PLOTLY_LOCALES = {
    es: { months: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"], shortMonths: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"], days: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"], shortDays: ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"], date: "%d/%m/%Y" },
    pt: { months: ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"], shortMonths: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"], days: ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"], shortDays: ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"], date: "%d/%m/%Y" }
  };
  function plotlyLocale() {
    const P = global.Plotly;
    if (!P || typeof P.register !== "function" || typeof P.setPlotConfig !== "function") return;
    if (!P._pyevLocales) {
      try {
        P.register(Object.keys(PLOTLY_LOCALES).map((name) => ({ moduleType: "locale", name: name, dictionary: {}, format: PLOTLY_LOCALES[name] })));
        P._pyevLocales = true;
      } catch (e) { return; }
    }
    P.setPlotConfig({ locale: PLOTLY_LOCALES[current] ? current : "en-US" });
  }
  function t(key, vars) { let s = (dict[current] && dict[current][key]) || dict.es[key] || key; if (vars) Object.keys(vars).forEach(k => { s = s.replaceAll("{" + k + "}", vars[k]); }); return s; }
  /** Public name of a powertrain key. PHEV shows as "PHEV + REEV" family; full label unless short. */
  function ptName(k, short) {
    if (k === "OTHERS") return "mild";
    if (k === "PHEV") return t(short ? "pt_phev_short" : "pt_phev");
    return k;
  }
  /** Legend-sized PHEV name: full label when the viewport is wide enough, short on phones. */
  function ptLegend(k) {
    const narrow = typeof global.innerWidth === "number" && global.innerWidth < 720;
    return ptName(k, narrow);
  }
  function apply() {
    document.documentElement.lang = current;
    document.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-attr]").forEach(el => { const [attr, key] = el.dataset.i18nAttr.split(":"); el.setAttribute(attr, t(key)); });
    const b = document.getElementById("themeToggle"); if (b) { b.textContent = t(document.documentElement.dataset.theme === "dark" ? "theme_light" : "theme_dark"); b.setAttribute("aria-label", t("theme_aria")); }
    const sel = document.getElementById("languageToggle"); if (sel) {
      const labels = { es: ["🇵🇾 ES", "lang_es"], pt: ["🇧🇷 PT", "lang_pt"], en: ["🇺🇸 EN", "lang_en"] };
      sel.value = current; sel.setAttribute("aria-label", t("language"));
      sel.querySelectorAll("option").forEach(opt => { const item = labels[opt.value]; if (item) { opt.textContent = item[0]; opt.setAttribute("aria-label", t(item[1])); } });
    }
    plotlyLocale();
    global.dispatchEvent(new CustomEvent("pyev-lang", { detail: current }));
  }
  function setLanguage(lang) { current = dict[lang] ? lang : "es"; try { localStorage.setItem("pyev-lang", current); } catch (e) {} apply(); }
  try { const saved = localStorage.getItem("pyev-lang"); if (dict[saved]) current = saved; } catch (e) {}
  plotlyLocale();
  global.PYEV = global.PYEV || {};
  global.PYEV.t = t; global.PYEV.language = () => current; global.PYEV.setLanguage = setLanguage; global.PYEV.applyLanguage = apply;
  global.PYEV.ptName = ptName; global.PYEV.ptLegend = ptLegend;
  /*
   * REEV note: any element with data-reev-note="<path to data/summary.json>" lists the
   * models flagged REEV in the vehicle data (summary.json "reev_models", built by
   * scripts/build-summary.py from the `subtipo` column of data/models/*.csv). Hidden when
   * the list is missing or empty.
   */
  let reevModels = null;
  function renderReev() {
    document.querySelectorAll("[data-reev-note]").forEach(el => {
      const list = Array.isArray(reevModels) ? reevModels.filter(Boolean) : [];
      if (!list.length) { el.hidden = true; el.textContent = ""; return; }
      el.textContent = t("reev_note", { models: list.join(", ") });
      el.hidden = false;
    });
  }
  function loadReev() {
    const el = document.querySelector("[data-reev-note]");
    if (!el || reevModels) { renderReev(); return; }
    fetch(el.dataset.reevNote, { cache: "no-cache" })
      .then(r => (r.ok ? r.json() : null))
      .then(j => { reevModels = (j && Array.isArray(j.reev_models)) ? j.reev_models : []; renderReev(); })
      .catch(() => { reevModels = []; renderReev(); });
  }
  global.addEventListener("pyev-lang", renderReev);
  document.addEventListener("DOMContentLoaded", loadReev);
  document.addEventListener("DOMContentLoaded", () => { const sel = document.getElementById("languageToggle"); if (sel) sel.addEventListener("change", e => setLanguage(e.target.value)); apply(); });
})(window);
