// ============================================================
// LOCKET VIP & CAPTIONS - TỐI ƯU HÓA BỞI HOÀNG KHÁNH NAM
// Dành riêng cho kho: hknxyz08/abc
// Cleaned: Gỡ Popup, gỡ Viền rác, tối ưu tốc độ load
// ============================================================

var ua = $request.headers["User-Agent"] || $request.headers["user-agent"] || "";
var obj = JSON.parse($response.body);

if (ua.includes("Locket")) {
    obj.Attention = "Bản Mod VIP tự host độc quyền bởi Hoàng Khánh Nam";
    obj.entries = obj.entries || {};

    // ============================================================
    // 1. CẤU HÌNH GOLD & TÍNH NĂNG VIP (Đã gỡ Popup giới thiệu)
    // ============================================================
    Object.assign(obj.entries, {
        feature_gates: JSON.stringify({
            app_icon_picker: "enabled", camera_roll: "enabled", camera_theme: "enabled",
            locket_views: "enabled", long_captions: "enabled", longer_video: "enabled",
            unlimited_friends: "enabled", priority_support: "enabled", profile_badge: "enabled",
            remove_ads: "enabled", video: "enabled", custom_widget_frames: "enabled", streak_recovery: "enabled"
        }),
        upsell_features: JSON.stringify({
            app_icon_picker: true, camera_roll: true, camera_theme: true,
            locket_views: true, remove_ads: true, custom_widget_frames: true
        }),
        paywall_presentation_config: JSON.stringify({
            uid: "paywall_testflight", onboarding: false, after_sent_moment: false,
            on_foreground: false, interval: 2592000, profile_banner: true
        }),
        android_subscribe_gold_button_enabled: "false",
        profile_badge_visible: "true",
        lunar_new_year_app_icon_enabled: "true"
    });

    // ============================================================
    // 2. CHẶN QUẢNG CÁO & THEO DÕI NGẦM (Tăng tốc app)
    // ============================================================
    Object.assign(obj.entries, {
        history_ads_mode: "off",
        history_ads_prefetch_count: "0",
        history_ads_prefetch_immediate: "false",
        history_ads_dynamic_insertion: "false",
        history_ads_debug_menu: "false",
        sentry_sample_rate: "0",
        sentry_network_tracing: "false",
        sentry_performance_tracking: "false"
    });

    // ============================================================
    // 3. CAMERA CHẤT LƯỢNG CAO & BỘ LỌC
    // ============================================================
    Object.assign(obj.entries, {
        camera: JSON.stringify({
            gold_max_duration: 60.0, max_duration: 60.0,
            ultra_wide: true, volume_button: true, flash_button: true, telephoto: true,
            quality_mbps: 0.8
        }),
        camera_roll: JSON.stringify({
            gold_max_duration: 30.0, video_max_duration: 30.0, max_duration: 30.0,
            quality_mbps: 0.8, flash_button: true
        }),
        live_photos: JSON.stringify({ capture: true, video: true, viewing: true, catch_up: true }),
        camera_filter_config: JSON.stringify({
            allows_custom_filters: true, show_filter_button: true, sheet_enabled: true, open_sheet_immediately: true,
            sheet_filters: [
                { title: { en: "Goofy" }, filter_ids: ["okay_wig", "influencer", "looks_maxxing", "toothless", "bye_brows"] },
                { title: { en: "Looks" }, filter_ids: ["bowling_ball", "blonde_bleached", "beard", "bob_cut", "buns", "tatted", "mohawk", "braces"] },
                { title: { en: "Cute" }, filter_ids: ["cutesy", "sticker_face", "flower_crown", "love_bug"] }
            ],
            picker_filters: ["okay_wig", "influencer", "looks_maxxing", "cutesy", "sticker_face", "flower_crown"]
        }),
        camera_roll_preview_enabled: "true",
        camera_roll_video_enabled: "true",
        video_sound_enabled: "true",
        zoom_enabled: "true"
    });

    // ============================================================
    // 4. MỞ KHÓA BẠN BÈ KHÔNG GIỚI HẠN
    // ============================================================
    Object.assign(obj.entries, {
        max_friends_count: "999999999",
        friend_limit_mode: "0",
        show_friend_limit_on_cam: "false",
        celebrity_inbox_enabled: "true",
        friends_sheet_locket_count_config: JSON.stringify({ items: [ { threshold: 0, icon_name: "heart" }, { threshold: 1, icon_name: "heart.fill" }, { threshold: 10, emoji: "🤍" }, { threshold: 100, emoji: "💛" }, { threshold: 500, emoji: "❤️‍🔥" }, { threshold: 1000, emoji: "🌟🫶🌟" } ]}),
        hide_friends_enabled: "true",
        show_all_contacts: "true"
    });

    // ============================================================
    // 5. MOMENTS, STREAK & CHAT
    // ============================================================
    try {
        var streak = JSON.parse(obj.entries.streak_config || "{}");
        streak.minimum_recovery_count = 0; streak.minimum_display_count = 0;
        obj.entries.streak_config = JSON.stringify(streak);
    } catch (e) {}

    Object.assign(obj.entries, {
        moment_views_enabled: "true",
        moment_reactions_v2: "true",
        chat_reactions_enabled: "true",
        typing_indicators_enabled: "true",
        unsend_message_enabled: "true",
        conversations_enabled: "true",
        groups_enabled: "true"
    });

    // ============================================================
    // 6. GIAO DIỆN & TỐI ƯU HÓA (Đã gỡ Viền Widget rác)
    // ============================================================
    Object.assign(obj.entries, {
        widget_badge_enabled: "true",
        journal_settings: JSON.stringify({
            debug_menu_enabled: false, focus_animation: false, compact_header: true,
            friends_button: false, reverse_scroll_direction: false, streak_visualization: true,
            streak_visualization_style: "gradient", streak_header_minimum_count: 0, streak_visualization_minimum_count: 2,
            overlay_indicators: { location: false, music: true, static_content: true, weather: true }
        }),
        custom_profile_pics: "true"
    });

    // ============================================================
    // 7. CAPTION NHÃN DÁN ĐỘC QUYỀN
    // ============================================================
    Object.assign(obj.entries, {
        captions_enabled: "true",
        music_caption_enabled: "true",
        link_caption_link_enabled: "true",
        overlay_dynamic_captions: JSON.stringify([
            "standard", "poll", "color_palette", "review", "music", "location",
            "weather", "time", "streak", "locket_count", "custom"
        ]),
        overlay_items: JSON.stringify([
            {
                section: "🎨 Tình yêu & Cơm chó 💕",
                items: [
                    { overlay_id: "caption:em_nho_anhh", source: "remote", caption: { background: { colors: ["#FF6B81", "#FF8E9E", "#FFB3C6"] }, icon: { data: "🥺", type: "emoji" }, max_lines: 1, text: "em nhớ anhh", text_color: "#8C1938", type: "static_content" } },
                    { overlay_id: "caption:nho_anh_phien", source: "remote", caption: { background: { colors: ["#F0B5CB", "#F6D0DF", "#DCCAF0"] }, icon: { data: "🥺", type: "emoji" }, max_lines: 1, text: "nhớ anh tới mức hơi phiền", text_color: "#70445A", type: "static_content" } },
                    { overlay_id: "caption:i_love_you", source: "remote", caption: { background: { colors: ["#FF8FAB", "#FFC2D1", "#FFE5EC"] }, icon: { data: "💗", type: "emoji" }, max_lines: 1, text: "i love you", text_color: "#8A304F", type: "static_content" } },
                    { overlay_id: "caption:yeu_cuc_dang", source: "remote", caption: { background: { colors: ["#F2B5C8", "#F8D5D9", "#F6E5D2"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "yêu cục dàng", text_color: "#754454", type: "static_content" } },
                    { overlay_id: "caption:yeu_emmm", source: "remote", caption: { background: { colors: ["#F2AFC6", "#F7C9D9", "#E5CFF4"] }, icon: { data: "💗", type: "emoji" }, max_lines: 1, text: "Yeu Emmm", text_color: "#70445C", type: "static_content" } },
                    { overlay_id: "caption:yeu_anhhh", source: "remote", caption: { background: { colors: ["#B8C9F2", "#D5DDF8", "#E8CFF0"] }, icon: { data: "🫶", type: "emoji" }, max_lines: 1, text: "Yeu Anhhh", text_color: "#414C72", type: "static_content" } },
                    { overlay_id: "caption:baby_love", source: "remote", caption: { background: { colors: ["#FFB6C1", "#FF69B4", "#FF1493"] }, icon: { data: "🧸", type: "emoji" }, max_lines: 1, text: "Baby Love 💖", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:muon_duoc_om", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "🫂", type: "emoji" }, max_lines: 1, text: "Muốn được ôm", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:cho_hun_mieng", source: "remote", caption: { background: { colors: ["#F3AFC7", "#F8D0D8", "#F4C9BB"] }, icon: { data: "😘", type: "emoji" }, max_lines: 1, text: "cho hun miếng coi", text_color: "#754252", type: "static_content" } },
                    { overlay_id: "caption:me_anh_me_ngu", source: "remote", caption: { background: { colors: ["#C4C8EF", "#DED3F4", "#EBCDE4"] }, icon: { data: "💤", type: "emoji" }, max_lines: 1, text: "mê anh hơn mê ngủ", text_color: "#4F4770", type: "static_content" } },
                    { overlay_id: "caption:iu_thi_noi", source: "remote", caption: { background: { colors: ["#FFD166", "#FFE8A3", "#FFF3D0"] }, icon: { data: "🤭", type: "emoji" }, max_lines: 1, text: "iu thì nói, đừng có ngại", text_color: "#704510", type: "static_content" } },
                    { overlay_id: "caption:iu_hong_thi_bao", source: "remote", caption: { background: { colors: ["#FF6B6B", "#FF9999", "#FFD1C9"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "iu hong thì bảo", text_color: "#812626", type: "static_content" } },
                    { overlay_id: "caption:anh_thuong_em", source: "remote", caption: { background: { colors: ["#A0C4FF", "#BDE0FE", "#DFF3FF"] }, icon: { data: "🥹", type: "emoji" }, max_lines: 1, text: "anh có thương em thiệt hong", text_color: "#23466F", type: "static_content" } },
                    { overlay_id: "caption:nha_co_anh_chua", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FAD0C4"] }, icon: { data: "🏠", type: "emoji" }, max_lines: 1, text: "nhà có nóc chưa anh?", text_color: "#7A283A", type: "static_content" } },
                    { overlay_id: "caption:dinh_nhu_keo", source: "remote", caption: { background: { colors: ["#FBC2EB", "#A6C1EE"] }, icon: { data: "🧲", type: "emoji" }, max_lines: 1, text: "dính như keo 502", text_color: "#4A3B69", type: "static_content" } },
                    { overlay_id: "caption:chi_thich_minh_anh", source: "remote", caption: { background: { colors: ["#FF758C", "#FF7EB3"] }, icon: { data: "💘", type: "emoji" }, max_lines: 1, text: "chỉ thích mình anh thui", text_color: "#FFFFFF", type: "static_content" } }
                ]
            },
            {
                section: "🎨 Gen Z & Xéo xắt 💅",
                items: [
                    { overlay_id: "caption:feeling_cute", source: "remote", caption: { background: { colors: ["#F8BBD0", "#E91E63"] }, icon: { data: "🌷", type: "emoji" }, max_lines: 1, text: "Feeling Cute", text_color: "#FFFFFFE5", type: "static_content" } },
                    { overlay_id: "caption:cutie_pie", source: "remote", caption: { background: { colors: ["#FFDEE9", "#FFB6C1", "#FF9AA2"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "Cutie Pie 🌸", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:ngoan_xinh_iu", source: "remote", caption: { background: { colors: ["#F3C1D4", "#F8DDE5", "#E8CFF0"] }, icon: { data: "💗", type: "emoji" }, max_lines: 1, text: "ngoan xinh iu của ai đây", text_color: "#71465D", type: "static_content" } },
                    { overlay_id: "caption:hom_nay_slay", source: "remote", caption: { background: { colors: ["#C5B5E8", "#DDD0F2", "#F0C9DD"] }, icon: { type: "sf_symbol", data: "sparkles", color: "#514368" }, max_lines: 1, text: "hôm nay cũng slay", text_color: "#514368", type: "static_content" } },
                    { overlay_id: "caption:xinh_la_tai_nang", source: "remote", caption: { background: { colors: ["#F0B5CA", "#F5D2DD", "#EAD1F0"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "xinh là một loại tài năng", text_color: "#70435B", type: "static_content" } },
                    { overlay_id: "caption:dep_khong_ly_do", source: "remote", caption: { background: { colors: ["#E5B7CD", "#F0D0DC", "#DCCCF0"] }, icon: { data: "🪞", type: "emoji" }, max_lines: 1, text: "đẹp không cần lý do", text_color: "#67455C", type: "static_content" } },
                    { overlay_id: "caption:main_character", source: "remote", caption: { background: { colors: ["#D6B8E8", "#E8CDEB", "#F3D2D9"] }, icon: { type: "sf_symbol", data: "movieclapper.fill", color: "#5A4366" }, max_lines: 1, text: "main character của cuộc đời mình", text_color: "#5A4366", type: "static_content" } },
                    { overlay_id: "caption:khong_co_nhu_cau", source: "remote", caption: { background: { colors: ["#E0C3FC", "#8EC5FC"] }, icon: { data: "🙄", type: "emoji" }, max_lines: 1, text: "không có nhu cầu giải thích", text_color: "#3A3863", type: "static_content" } },
                    { overlay_id: "caption:dep_co_gi_sai", source: "remote", caption: { background: { colors: ["#FAD0C4", "#FFD1FF"] }, icon: { data: "✨", type: "emoji" }, max_lines: 1, text: "đẹp có gì sai đâu trời", text_color: "#6E3B58", type: "static_content" } },
                    { overlay_id: "caption:lowkey_nhung_chat", source: "remote", caption: { background: { colors: ["#434343", "#1C1C1C"] }, icon: { data: "🕶️", type: "emoji" }, max_lines: 1, text: "lowkey nhưng mà chất", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:tam_trang_thoi_tiet", source: "remote", caption: { background: { colors: ["#A1C4FD", "#C2E9FB"] }, icon: { data: "🌦️", type: "emoji" }, max_lines: 1, text: "tâm trạng tùy thời tiết", text_color: "#2B4C7E", type: "static_content" } }
                ]
            },
            {
                section: "🎨 Meme & Bất ổn 🫠",
                items: [
                    { overlay_id: "caption:check_var", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "📺", type: "emoji" }, max_lines: 1, text: "Check VAR liền", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:so_ho_la_bao", source: "remote", caption: { background: { colors: ["#F5B8A9", "#F6D0B2", "#E8BFCB"] }, icon: { data: "🚨", type: "emoji" }, max_lines: 1, text: "sơ hở là báo", text_color: "#713F40", type: "static_content" } },
                    { overlay_id: "caption:chay_ngay_di", source: "remote", caption: { background: { colors: ["#D31027", "#EA384D"] }, icon: { data: "🏃💨", type: "emoji" }, max_lines: 1, text: "Chạy ngay đi", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:bat_on_that_su", source: "remote", caption: { background: { colors: ["#636363", "#A2AB58"] }, icon: { data: "🫠", type: "emoji" }, max_lines: 1, text: "Bất ổn thật sự", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:toi_cong_chuyen", source: "remote", caption: { background: { colors: ["#F2B5A7", "#F6D1B5", "#E9C2D5"] }, icon: { data: "💀", type: "emoji" }, max_lines: 1, text: "tới công chuyện nữa rồi", text_color: "#634044", type: "static_content" } },
                    { overlay_id: "caption:xiu_ngang", source: "remote", caption: { background: { colors: ["#C0B7E5", "#D8D0F0", "#EACDE2"] }, icon: { data: "💀", type: "emoji" }, max_lines: 1, text: "xĩu ngang xĩu dọc", text_color: "#504567", type: "static_content" } },
                    { overlay_id: "caption:overthinking", source: "remote", caption: { background: { colors: ["#2C3E50", "#4CA1AF"] }, icon: { data: "🤯", type: "emoji" }, max_lines: 1, text: "Overthinking vai chưởng", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:rot_nuoc_mat", source: "remote", caption: { background: { colors: ["#1CB5E0", "#000046"] }, icon: { data: "😭", type: "emoji" }, max_lines: 1, text: "Rớt nước mắt", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:het_cuu", source: "remote", caption: { background: { colors: ["#FF512F", "#DD2476"] }, icon: { data: "🚑", type: "emoji" }, max_lines: 1, text: "ca này hết cứu", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:tram_cam_ngang", source: "remote", caption: { background: { colors: ["#606C88", "#3F4C6B"] }, icon: { data: "🗿", type: "emoji" }, max_lines: 1, text: "trầm cảm ngang luôn á", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:nao_dang_load", source: "remote", caption: { background: { colors: ["#F6D365", "#FDA085"] }, icon: { data: "⏳", type: "emoji" }, max_lines: 1, text: "não đang load 1%...", text_color: "#6B3410", type: "static_content" } },
                    { overlay_id: "caption:xin_phep_tang_hinh", source: "remote", caption: { background: { colors: ["#BDC3C7", "#2C3E50"] }, icon: { data: "👻", type: "emoji" }, max_lines: 1, text: "xin phép tàng hình", text_color: "#FFFFFF", type: "static_content" } }
                ]
            },
            {
                section: "🧋 Ăn uống & Trà sữa 🍜",
                items: [
                    { overlay_id: "caption:tra_sua_cuu_roi", source: "remote", caption: { background: { colors: ["#E6B980", "#EACDA3"] }, icon: { data: "🧋", type: "emoji" }, max_lines: 1, text: "trà sữa cứu rỗi tâm hồn", text_color: "#593A1E", type: "static_content" } },
                    { overlay_id: "caption:giam_can_ngay_mai", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF", "#F6D365"] }, icon: { data: "🍗", type: "emoji" }, max_lines: 1, text: "giảm cân để ngày mai tính", text_color: "#7A2E3D", type: "static_content" } },
                    { overlay_id: "caption:doi_bung_qua_troi", source: "remote", caption: { background: { colors: ["#FBD786", "#F7797D"] }, icon: { data: "🍜", type: "emoji" }, max_lines: 1, text: "đói bụng xỉu ngang", text_color: "#6E2326", type: "static_content" } },
                    { overlay_id: "caption:che_do_an_kieng", source: "remote", caption: { background: { colors: ["#96E6A1", "#D4FC79"] }, icon: { data: "🥗", type: "emoji" }, max_lines: 1, text: "đang trong chế độ ăn kiêng", text_color: "#27592D", type: "static_content" } },
                    { overlay_id: "caption:ca_phe_tinh_tao", source: "remote", caption: { background: { colors: ["#8E6E53", "#C69C6D"] }, icon: { data: "☕", type: "emoji" }, max_lines: 1, text: "nạp caffein chống buồn ngủ", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:an_ca_the_gioi", source: "remote", caption: { background: { colors: ["#FFECD2", "#FCB69F"] }, icon: { data: "🍔", type: "emoji" }, max_lines: 1, text: "mục tiêu: ăn cả thế giới", text_color: "#783823", type: "static_content" } },
                    { overlay_id: "caption:mat_tra_dao", source: "remote", caption: { background: { colors: ["#FF9A8B", "#FF6A88", "#FF99AC"] }, icon: { data: "🍑", type: "emoji" }, max_lines: 1, text: "làm ly trà đào cho mát", text_color: "#FFFFFF", type: "static_content" } }
                ]
            },
            {
                section: "📚 Học tập, Deadline & Ví tiền 💻",
                items: [
                    { overlay_id: "caption:chay_deadline", source: "remote", caption: { background: { colors: ["#EB3349", "#F45C43"] }, icon: { data: "🔥", type: "emoji" }, max_lines: 1, text: "đang chạy deadline sấp mặt", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:vi_dang_khoc", source: "remote", caption: { background: { colors: ["#7F7FD5", "#86A8E7", "#91EAE4"] }, icon: { data: "💸", type: "emoji" }, max_lines: 1, text: "ví tiền đang khóc thét", text_color: "#26345E", type: "static_content" } },
                    { overlay_id: "caption:di_hoc_vi_dam_me", source: "remote", caption: { background: { colors: ["#89F7FE", "#66A6FF"] }, icon: { data: "🎒", type: "emoji" }, max_lines: 1, text: "đi học vì đam mê", text_color: "#1E437A", type: "static_content" } },
                    { overlay_id: "caption:luoi_bieng_mode", source: "remote", caption: { background: { colors: ["#D4FC79", "#96E6A1"] }, icon: { data: "🦥", type: "emoji" }, max_lines: 1, text: "bật chế độ lười biếng", text_color: "#28542E", type: "static_content" } },
                    { overlay_id: "caption:can_nghi_phep", source: "remote", caption: { background: { colors: ["#4FACFE", "#00F2FE"] }, icon: { data: "🏝️", type: "emoji" }, max_lines: 1, text: "cần một kỳ nghỉ gấp", text_color: "#13436B", type: "static_content" } },
                    { overlay_id: "caption:on_thi_xuyen_dem", source: "remote", caption: { background: { colors: ["#141E30", "#243B55"] }, icon: { data: "📖", type: "emoji" }, max_lines: 1, text: "ôn thi xuyên màn đêm", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:luong_chua_ve", source: "remote", caption: { background: { colors: ["#F9D423", "#FF4E50"] }, icon: { data: "🤑", type: "emoji" }, max_lines: 1, text: "hóng lương từng giây", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:tan_ca_roi", source: "remote", caption: { background: { colors: ["#FA709A", "#FEE140"] }, icon: { data: "🎉", type: "emoji" }, max_lines: 1, text: "tan làm rồi quẩy thui", text_color: "#6E1E38", type: "static_content" } }
                ]
            },
            {
                section: "🌙 Chill, Tâm trạng & Đêm khuya ✨",
                items: [
                    { overlay_id: "caption:chill_mot_chut", source: "remote", caption: { background: { colors: ["#A18CD1", "#FBC2EB"] }, icon: { data: "🎧", type: "emoji" }, max_lines: 1, text: "chill một chút cho nhẹ đầu", text_color: "#46336E", type: "static_content" } },
                    { overlay_id: "caption:chua_ngu_duoc", source: "remote", caption: { background: { colors: ["#0F2027", "#203A43", "#2C5364"] }, icon: { data: "🦉", type: "emoji" }, max_lines: 1, text: "giờ này vẫn chưa ngủ", text_color: "#E0F7FA", type: "static_content" } },
                    { overlay_id: "caption:healing_time", source: "remote", caption: { background: { colors: ["#C1DFC4", "#DEECDD"] }, icon: { data: "🌿", type: "emoji" }, max_lines: 1, text: "đang trong quá trình healing", text_color: "#2E5233", type: "static_content" } },
                    { overlay_id: "caption:hoang_hon_buon", source: "remote", caption: { background: { colors: ["#F83600", "#FE8C00"] }, icon: { data: "🌅", type: "emoji" }, max_lines: 1, text: "hoàng hôn hôm nay đẹp ghê", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:tam_trang_roi_boi", source: "remote", caption: { background: { colors: ["#8BAAAA", "#AE8B9C"] }, icon: { data: "🌧️", type: "emoji" }, max_lines: 1, text: "tâm trạng hơi rối bời", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:chuc_ngu_ngon", source: "remote", caption: { background: { colors: ["#30CFD0", "#330867"] }, icon: { data: "🌙", type: "emoji" }, max_lines: 1, text: "chúc cả nhà ngủ ngon", text_color: "#FFFFFF", type: "static_content" } }
                ]
            }
        ])
    });
}

$done({ body: JSON.stringify(obj) });
