// ===== MusicLand v3 — Real artwork, real previews, bilingual, pro player =====
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const icon = (n,cls='') => `<svg class="ic ${cls}"><use href="#i-${n}"/></svg>`;
const enc = s => encodeURIComponent(s).replace(/'/g,'%27');
const dec = s => { try{ return decodeURIComponent(s); }catch(e){ return s; } };
const selEsc = s => (window.CSS && CSS.escape) ? CSS.escape(s) : String(s).replace(/["\\]/g,'\\$&');
function hashHue(seed){ let h=0; for(const ch of String(seed)) h=(h*31+ch.charCodeAt(0))%360; return h; }
function load(k,d){ try{ const v=JSON.parse(localStorage.getItem(k)); return v==null?d:v; }catch(e){ return d; } }
function arrOf(v){ return Array.isArray(v)?v:[]; }

// ---------- i18n ----------
const I18N = {
en:{brand:'MusicLand',nav_home:'Home',nav_browse:'Browse',nav_countries:'Countries',nav_world:'Top Worldwide',nav_fusion:'Fusion Lab',nav_library:'Your Library',side_regions:'By Region',side_quick:'Quick Discover',side_playlists:'Your Playlists',no_playlists:'No playlists yet',new_playlist:'New Playlist',traveler:'Music Traveler',search_ph:'Search songs, artists, countries…',quick_roulette:'Random Country',quick_shuffle:'Shuffle Play',greet_morning:'Good morning',greet_afternoon:'Good afternoon',greet_evening:'Good evening',greet_night:'Burning the midnight oil',greet_sub:'Ready to circle the globe in sound?',made_for_you:'Made For You',reco_global:'The highest-rated tracks on Earth right now',reco_personal:'Because you explored these countries',jump_countries:'Jump Into a Country',top_artists_world:'Top Artists Worldwide',see_all:'See all',footer:'MusicLand — One world, every sound. Scores blend Spotify, Apple Music, SoundCloud & Bandcamp.',browse_eyebrow:'Browse',browse_title:'Find your sound',browse_sub:'Explore music by mood, genre, region, decade or platform.',cat_mood:'By Mood',cat_genre:'By Genre',cat_region:'By Region',cat_decade:'By Decade',cat_platform:'By Platform',back:'Back',play_all:'Play all',countries_eyebrow:'Explore the world',countries_title:'30 Countries. 30 Sounds.',countries_sub:'Pick a country to discover its greatest music.',search_country_ph:'Search country or genre…',reg_all:'All',reg_asia:'Asia',reg_europe:'Europe',reg_americas:'Americas',reg_africa:'Africa',reg_oceania:'Oceania',world_eyebrow:'Charts',world_title:'Top Worldwide',world_sub:'The highest-rated artists and songs across Spotify, Apple Music, SoundCloud and Bandcamp.',leaderboard:'Artist Leaderboard',chart_global:'Top 50 — Global',chart_sub:'Sort by your favourite platform',plat_all:'MusicLand Score',fusion_title:'Fusion Lab',fusion_sub:'Pick two countries and invent a sound that never existed before.',country_a:'Country A',country_b:'Country B',lib_eyebrow:'Your collection',lib_title:'Your Library',pp_level:'Level',pp_countries:'Countries',pp_liked:'Liked',tab_liked:'Liked Songs',tab_playlists:'Playlists',tab_recent:'Recently Played',tab_following:'Following',now_playing:'Now Playing',np_empty:'Pick a song and it will appear here.',p_default_title:'Nothing playing',p_default_sub:'Pick a song to start listening',close:'Close',roulette_title:'Random Country',roulette_sub:'Let fate choose your next destination.',roulette_go:'Travel there',create:'Create',pl_name_ph:'New playlist name…',tab_tracks:'Top Tracks',tab_artists:'Artists',tab_dna:'Sound DNA',tab_time:'Time Machine',tab_concerts:'Concerts',play:'Play',shuffle:'Shuffle',follow:'Follow',following:'Following',songs:'songs',artists:'artists',countries_w:'countries',monthly:'monthly listeners',ml_score:'MusicLand Score',capital:'Capital',vibe:'Vibe',up_next:'Up Next',about:'About',dna_title:'Sound DNA',time_title:'Time Machine',time_sub:'Drag through the decades and watch this country\'s sound evolve.',era1:'golden traditional era',era2:'golden pop era',era3:'digital era',era4:'streaming era',in_decade:'In the {d}s, {c} was in its {era}. Closest tracks:',concerts_note:'MusicLand Concert Radar finds shows near you and alerts you before tickets sell out.',reminder_set:'🎟️ Concert reminder set!',liked_songs:'Liked Songs',your_playlists:'Your Playlists',no_favs:'No liked songs yet. Tap the heart on any track.',no_history:'Nothing played yet. Your recent tracks will show up here.',no_following:'You are not following any country yet. Tap Follow on a country page.',no_playlists_lib:'No playlists yet. Create one, or press + on any track.',songs_count:'{n} songs',shuffle_on:'🔀 Shuffle on',shuffle_off:'Shuffle off',repeat_off:'Repeat off',repeat_all:'Repeat all',repeat_one:'Repeat one',toast_fav_add:'❤️ Added to Liked Songs +15 XP',toast_fav_rm:'Removed from Liked Songs',toast_stamp:'🎫 Country stamped in your passport! +50 XP',toast_playing:'▶ Now playing: {t} — {a}',toast_pick:'Pick a song first 🎵',full_tag:'FULL SONG',src_health:'Playback sources',src_health_sub:'Live reachability test — if songs stay 30s, screenshot this and send it.',src_check:'Check connection',src_testing:'Testing sources…',md_title:'Full Songs — MusicDel · ValaMusic · BeMelody',md_ph:'Search a song or singer on MusicDel…',md_searching:'Searching MusicDel…',md_none:'Nothing found on MusicDel. Try another name.',md_latest:'Latest',md_search:'Search',md_note:'Full MP3 songs found live on MusicDel, ValaMusic and BeMelody — tap play and they stream in full quality. Add them to your playlists with +.',ss_open:'SongSara — instrumental archive (opens site)',ss_note:'SongSara blocks automated access, so it opens in your browser.',jam_need_q:'Type a song or artist name — results come from Jamendo (licensed).',srcs_toggle:'Unofficial download sites (MusicDel · ValaMusic · BeMelody)',srcs_on:'Download-site sources ON',srcs_off:'Download-site sources OFF — only licensed sources & 30s previews',mb_open:'MelodiBox — huge archive (opens site)',ir_open:'iromusic — web player & app (opens site)',rj_open:'Radio Javan — Persian pop & rap (opens site)',srcs_side:'Full songs from download sites',srcs_side_hint:'ON = every song plays in full, not a 30-second preview',add_song:'Add song',my_songs:'My Songs',my_songs_sub:'Songs you added yourself — full versions from YouTube',my_songs_empty:'No custom songs yet. Tap + and add your first one.',custom_link_ph:'YouTube link (optional)',custom_title_ph:'Song title',custom_artist_ph:'Artist (optional)',custom_add:'Add',custom_added:'🎵 Song added to My Songs',custom_need:'Paste a YouTube link or type a title',custom_modal_title:'Add your own song',src_finding:'Finding the best source…',sleep_timer:'Sleep timer',sleep_on:'🌙 Sleep: {n} min',sleep_off:'Sleep timer off',sleep_done:'🌙 Sleep timer finished — good night!',share_card:'Share card',share_card_fail:'Could not create the share card',lyrics:'Lyrics',daily_mix:'Your Daily Mix',daily_mix_sub:'Personalized for your taste — refreshed as you listen',autoplay:'Autoplay similar',ap_on:'Autoplay on — similar songs keep playing',ap_off:'Autoplay off',download:'Download',downloaded:'Downloaded',dl_done:'Downloaded — available offline 🎧',dl_removed:'Download removed',dl_fail:'Download failed — no preview available',mixlab:'Mix Lab',mixlab_sub:'Slide to your vibe — the playlist builds itself',mix_energy:'Energy',mix_dance:'Dance',mix_acoustic:'Acoustic',mix_play:'Play mix',mix_chill:'Chill',mix_focus:'Focus',mix_party:'Party',mix_romantic:'Romantic',mix_workout:'Workout',recently_played:'Jump back in',src_retrying:'Retrying source…',src_failed_skip:'No playable source for this track — skipping.',toast_pl_created:'✅ Playlist “{n}” created',toast_pl_added:'✅ Added to “{n}”',toast_pl_exists:'Already in this playlist ℹ️',toast_pl_deleted:'🗑️ Playlist deleted',toast_fusion_saved:'💾 Fusion playlist saved!',toast_roulette:'🎡 Fate chose {c}!',fusion_result:'Fusion Lab Result',fusion_mix:'“{a}” meets “{b}” — a sound that never existed. You just invented it.',fusion_playlist:'Fusion Playlist',save_playlist:'💾 Save as Playlist',pl_header_add:'Add to playlist',pl_make_first:'You have no playlists yet — create one below:',remove_song:'Remove',delete_q:'Delete playlist “{n}”?',new_pl_title:'New Playlist',add_pl_title:'Add to Playlist',shuffle_play:'Shuffle Play',tracks_word:'tracks',search_none:'No results found 😕',level_xp:'Level {l} • {x} XP',story_stats:'Streams: {p} • MusicLand Score: {s}',phrase_title:'Musical phrase of ',phrase_sub:'Learn this phrase — it\'s how locals talk about music!',typed_mood:'songs',decade_word:'the {d}s',genre_country_n:'{n} countries',genre_best:'Top: {t}',mood_top:'Top {a} • {n} songs',followers_word:'following',globe_pick_sub:'30 countries are waiting for you',live_nav:'Live Charts',hero_top:'Top Track Right Now',hero_chart:'View Live Chart',live_eyebrow:'Charts — Updated Live',live_sub:'Real charts blended live from Deezer and Apple Music. Refreshed automatically as the platforms update.',tab_day:'Today',tab_week:'This Week',tab_month:'This Month',src_day:'Apple Music Charts · Deezer Global',src_week:'Apple Music (US·GB) · Deezer Global',src_month:'Apple Music (US·GB·DE·FR·JP) · Deezer Genre Charts',chart_top_day:'Top Songs Today',chart_top_week:'Top Songs This Week',chart_top_month:'Top Songs This Month',live_updated_now:'● Live • updated just now',live_updated_min:'● Live • updated {n}m ago',live_updated_hr:'● Live • updated {n}h ago',live_refresh:'Refresh',live_loading:'Fetching live charts…',live_fail:'Live charts are unreachable right now — showing your last saved charts.',live_toast_ok:'📈 Charts updated — fresh from the platforms',live_country_na:'The live chart is not available for this country yet.',live_country_title:'Live Top Songs',live_retry:'Try again',tab_live:'Live Chart',venues_nav:'Venues',venue_home_title:'Perfect for Your Venue',venues_eyebrow:'For Business',venues_title:'Music for Every Place',venues_sub:'Tap your place and get an instant playlist of top-rated songs fitted to its vibe. Fine-tune with mood, genre and country filters — like a professional DJ.',venue_top_tracks:'top tracks',vf_mood:'Mood',vf_genre:'Genre',vf_country:'Country',vm_all:'All moods',vm_happy:'Happy & upbeat',vm_light:'Light & calm',vm_focus:'Focus',vm_romantic:'Romantic',vm_party:'Party energy',vc_iran:'Iran only',vc_world:'International',vc_specific:'Specific country…',vf_minmatch:'Minimum match',vf_sort:'Sort by',vs_match:'Best match',vs_rated:'Highest rated',vs_energy:'Most energetic',vs_calm:'Calmest',venue_matches:'{n} tracks match your filters',venue_empty:'No tracks match these filters — try lowering the minimum match.',venue_reset:'Reset filters',venue_now_playing:'▶ Now playing: {v} playlist',venue_strong:'top-rated fits',venue_avg_match:'avg. match',venue_play_btn:'Play Venue Playlist',venue_back:'All venues',admin_nav:'Admin',admin_login_title:'Admin Login',admin_login_sub:'Enter the admin phone number or email to unlock the control panel.',admin_ph:'Phone or email',admin_login_btn:'Login',admin_denied:'⛔ Access denied — wrong admin credential',admin_welcome:'👑 Welcome back, Admin!',admin_panel:'Admin Panel',admin_panel_title:'Control Panel',admin_panel_sub:'Your command center for MusicLand.',admin_logout:'Log out',admin_role:'Administrator',admin_stat_tracks:'Songs',admin_stat_countries:'Countries',admin_stat_venues:'Venues',admin_stat_liked:'Liked Songs',admin_stat_playlists:'Playlists',admin_stat_live:'Live chart updated',admin_stat_top:'Top song overall',admin_refresh_live:'Refresh Live Charts',admin_clear_cache:'Clear Live Cache',admin_cache_cleared:'🗑️ Live cache cleared — charts will refetch',admin_locked:'This panel is for the app administrator only.',admin_unlock_btn:'Admin Login',auth_brand_sub:'One world, every sound',auth_login:'Login',auth_signup:'Sign Up',auth_name:'Full name',auth_contact:'Phone or email',auth_pass:'Password',auth_pass_hint:'At least 6 characters',auth_login_btn:'Enter MusicLand',auth_signup_btn:'Create account',auth_admin_link:'I am the admin',auth_err_fields:'Please fill in all fields',auth_err_contact:'Enter a valid phone (09xxxxxxxxx) or email',auth_err_pass:'Password must be at least 6 characters',auth_err_exists:'An account with this phone/email already exists — log in instead',auth_err_admin:'This phone/email belongs to the admin',auth_err_invalid:'Phone/email or password is incorrect',auth_welcome:'🎉 Welcome to MusicLand, {n}!',auth_logged_out:'Logged out. See you soon!',auth_logout:'Log out',admin_pass_ph:'Admin password',admin_change_pass:'Change admin password',admin_cur_pass:'Current password',admin_new_pass:'New password',admin_pass_changed:'✅ Admin password changed',admin_pass_wrong:'⛔ Current password is wrong',admin_pass_short:'New password must be at least 6 characters',admin_use_panel:'This is the admin account — use Admin Login with your password',otp_title:'Verification code',otp_sub:'We sent a 6-digit code to {c}',otp_ph:'6-digit code',otp_verify:'Verify',otp_resend:'Resend code',otp_resend_in:'Resend in {s}s',otp_sent:'📩 Code sent to {c}',otp_expired:'⌛ Code expired — request a new one',otp_wrong:'⛔ Wrong code',otp_too_many:'Too many attempts — request a new code',otp_sms_demo:'Demo SMS · your MusicLand code is',live_results:'Live results',stats_eyebrow:'Your Music DNA',stats_title:'My Listening Stats',stats_sub:'Your personal MusicLand wrapped — it grows as you listen.',stats_minutes:'Minutes listened',stats_plays:'Total plays',stats_top_country:'Top country',stats_top_artist:'Top artist',stats_xp:'Experience',stats_top_tracks:'Most played',stats_wrap:'MusicLand Wrapped',stats_share_text:'🎧 I listened {m} of music on MusicLand ({n} plays)!',share_stats:'Share my stats',share_copied:'✅ Link copied to clipboard',quiz_nav:'Quiz Game',quiz_eyebrow:'Guess the Song',quiz_title:'Guess the Song',quiz_sub:'Listen to the preview and guess the track. Streaks earn bonus points!',quiz_loading:'Loading a track…',quiz_listen:'Tap the big button to hear the preview again',quiz_question:'Question',quiz_next:'Next',quiz_correct:'✅ Correct!',quiz_wrong:'❌ It was: {t}',quiz_start:'Start game',quiz_best:'Best score',quiz_end:'Game over!',quiz_again:'Play again',radio_btn:'Radio',radio_toast:'📻 Radio: {n}',save_venue_playlist:'Save playlist',venue_pl_saved:'✅ Playlist saved: {n}',theme_label:'Theme',admin_users_title:'Registered users',admin_users_empty:'No users yet.',admin_user_deleted:'🗑️ User deleted',install_app:'Install App',install_title:'Install MusicLand on your phone',install_sub:'MusicLand gets its own icon on your home screen — full-screen, like a real app. Free and tiny.',install_android:'Android — Chrome',install_android_steps:'1) Tap Install app (or the menu then Install app).\n2) Confirm Install.\n3) Done — the MusicLand icon is on your home screen!',install_ios:'iPhone — Safari',install_ios_steps:'1) Tap the Share button at the bottom.\n2) Choose Add to Home Screen.\n3) Tap Add — MusicLand lives on your home screen now!',install_now:'Install now',install_done:'🎉 MusicLand installed on this phone',logout_account:'Log out',logout_account_q:'Tap again to confirm',logout_hint:'Switch accounts anytime — log out and sign in with another phone or email.'},
fa:{brand:'موزیک‌لند',nav_home:'خانه',nav_browse:'مرور',nav_countries:'کشورها',nav_world:'بهترین‌های جهان',nav_fusion:'آزمایشگاه فیوژن',nav_library:'کتابخانه من',side_regions:'بر اساس منطقه',side_quick:'کشف سریع',side_playlists:'پلی‌لیست‌های من',no_playlists:'هنوز پلی‌لیستی نداری',new_playlist:'پلی‌لیست جدید',traveler:'مسافر موسیقی',search_ph:'جستجو: آهنگ، هنرمند، کشور…',quick_roulette:'کشور شانسی',quick_shuffle:'پخش شانسی',greet_morning:'صبح بخیر',greet_afternoon:'ظهر بخیر',greet_evening:'عصر بخیر',greet_night:'نصف‌شب، وقت موسیقیه',greet_sub:'آماده‌ای دور دنیا رو با صدا سفر کنی؟',made_for_you:'پیشنهاد برای تو',reco_global:'بالاترین امتیازهای آهنگ‌های جهان همین حالا',reco_personal:'چون این کشورها رو کاوش کردی',jump_countries:'وارد یه کشور شو',top_artists_world:'برترین هنرمندان جهان',see_all:'مشاهده همه',footer:'موزیک‌لند — یه جهان، همه صداها. امتیازها ترکیبی از Spotify، Apple Music، SoundCloud و Bandcamp.',browse_eyebrow:'مرور',browse_title:'صدای موردعلاقه‌ت رو پیدا کن',browse_sub:'موسیقی رو بر اساس حال‌وهوا، ژانر، منطقه، دهه یا پلتفرم کشف کن.',cat_mood:'بر اساس حال‌وهوا',cat_genre:'بر اساس ژانر',cat_region:'بر اساس منطقه',cat_decade:'بر اساس دهه',cat_platform:'بر اساس پلتفرم',back:'بازگشت',play_all:'پخش همه',countries_eyebrow:'کاوش جهان',countries_title:'۳۰ کشور. ۳۰ صدا.',countries_sub:'یه کشور انتخاب کن تا بهترین‌های موسیقی‌ش رو کشف کنی.',search_country_ph:'جستجوی کشور یا ژانر…',reg_all:'همه',reg_asia:'آسیا',reg_europe:'اروپا',reg_americas:'آمریکا',reg_africa:'آفریقا',reg_oceania:'اقیانوسیه',world_eyebrow:'چارت‌ها',world_title:'بهترین‌های جهان',world_sub:'بالاترین امتیازهای هنرمندان و آهنگ‌ها در Spotify، Apple Music، SoundCloud و Bandcamp.',leaderboard:'لیدربورد هنرمندان',chart_global:'۵۰ برتر — جهانی',chart_sub:'بر اساس پلتفرم موردعلاقه‌ت مرتب کن',plat_all:'امتیاز موزیک‌لند',fusion_title:'آزمایشگاه فیوژن',fusion_sub:'دو کشور انتخاب کن و صدایی بساز که قبلاً وجود نداشته!',country_a:'کشور اول',country_b:'کشور دوم',lib_eyebrow:'مجموعه تو',lib_title:'کتابخانه من',pp_level:'سطح',pp_countries:'کشور',pp_liked:'پسندیده',tab_liked:'آهنگ‌های پسندیده',tab_playlists:'پلی‌لیست‌ها',tab_recent:'اخیراً پخش‌شده',tab_following:'دنبال‌شده‌ها',now_playing:'در حال پخش',np_empty:'یه آهنگ انتخاب کن تا اینجا نمایش داده بشه.',p_default_title:'آهنگی در حال پخش نیست',p_default_sub:'یه آهنگ انتخاب کن تا شروع کنی',close:'بستن',roulette_title:'کشور شانسی',roulette_sub:'بذار شانس مقصد بعدیت رو انتخاب کنه.',roulette_go:'سفر به این کشور',create:'ساختن',pl_name_ph:'نام پلی‌لیست جدید…',tab_tracks:'آهنگ‌های برتر',tab_artists:'هنرمندان',tab_dna:'DNA صدا',tab_time:'ماشین زمان',tab_concerts:'کنسرت‌ها',play:'پخش',shuffle:'شانسی',follow:'دنبال کردن',following:'دنبال‌شده',songs:'آهنگ',artists:'هنرمند',countries_w:'کشور',monthly:'شنونده ماهانه',ml_score:'امتیاز موزیک‌لند',capital:'پایتخت',vibe:'وایب',up_next:'آهنگ‌های بعدی',about:'درباره',dna_title:'DNA صدا',time_title:'ماشین زمان',time_sub:'از دهه‌ها عبور کن و تکامل صدای این کشور رو ببین.',era1:'دوران طلایی سنتی',era2:'دوران طلایی پاپ',era3:'دوران دیجیتال',era4:'دوران استریم',in_decade:'در دهه {d}، {c} در اوج {era} بود. نزدیک‌ترین آهنگ‌ها:',concerts_note:'رادار کنسرت موزیک‌لند کنسرت‌های نزدیک تو رو پیدا می‌کنه و قبل از تموم‌شدن بلیت‌ها خبرت می‌کنه.',reminder_set:'🎟️ یادآوری کنسرت تنظیم شد!',liked_songs:'آهنگ‌های پسندیده',your_playlists:'پلی‌لیست‌های تو',no_favs:'هنوز آهنگی رو پسند نکردی. روی قلب هر آهنگ بزن.',no_history:'هنوز چیزی پخش نکردی. آهنگ‌های اخیرت اینجا میان.',no_following:'هنوز کشوری رو دنبال نکردی. تو صفحه هر کشور دکمه دنبال‌کردن هست.',no_playlists_lib:'هنوز پلی‌لیستی نداری. یکی بساز یا روی علامت + کنار هر آهنگ بزن.',songs_count:'{n} آهنگ',shuffle_on:'🔀 شافل روشن شد',shuffle_off:'شافل خاموش شد',repeat_off:'تکرار خاموش',repeat_all:'تکرار همه',repeat_one:'تکرار این آهنگ',toast_fav_add:'❤️ به آهنگ‌های پسندیده اضافه شد +۱۵ XP',toast_fav_rm:'از آهنگ‌های پسندیده حذف شد',toast_stamp:'🎫 مهر کشور تو پاسپورتت زده شد! +۵۰ XP',toast_playing:'▶ در حال پخش: {t} — {a}',toast_pick:'اول یه آهنگ انتخاب کن 🎵',full_tag:'نسخه کامل',src_health:'منبع‌های پخش',src_health_sub:'تست زنده اتصال منبع‌ها — اگه آهنگا ۳۰ ثانیه موندن، از این قسمت اسکرین‌شات بفرست.',src_check:'بررسی اتصال',src_testing:'در حال بررسی منبع‌ها…',md_title:'آهنگ‌های کامل — موزیک‌دل · والاموزیک · به‌ملودی',md_ph:'اسم آهنگ یا خواننده رو توی موزیک‌دل جست‌وجو کن…',md_searching:'در حال جست‌وجو توی موزیک‌دل…',md_none:'توی موزیک‌دل چیزی پیدا نشد. اسم دیگه‌ای امتحان کن.',md_latest:'جدیدترین‌ها',md_search:'جست‌وجو',md_note:'آهنگ‌های کامل MP3 که زنده از موزیک‌دل، والاموزیک و به‌ملودی پیدا می‌شن — بزن پخش، با کیفیت کامل پخش می‌شن. با + می‌تونی بذاریشون توی پلی‌لیستت.',ss_open:'سانگ‌سرا — آرشیو بی‌کلام (باز کردن سایت)',ss_note:'سانگ‌سرا دسترسی خودکار رو بسته، پس توی مرورگرت باز می‌شه.',jam_need_q:'اسم آهنگ یا خواننده رو بنویس — نتایج از Jamendo (مجاز) میان.',srcs_toggle:'سایت‌های دانلود غیررسمی (موزیک‌دل · والاموزیک · به‌ملودی)',srcs_on:'منبع‌های سایت دانلود روشن شد',srcs_off:'منبع‌های سایت دانلود خاموش شد — فقط منبع مجاز و پیش‌نمایش ۳۰ ثانیه‌ای',mb_open:'ملودی‌باکس — آرشیو بزرگ (باز کردن سایت)',ir_open:'آیروموزیک — پخش‌کن وب و اپ (باز کردن سایت)',rj_open:'رادیو جوان — پاپ و رپ فارسی (باز کردن سایت)',srcs_side:'آهنگ کامل از سایت‌های دانلود',srcs_side_hint:'روشن = همه آهنگ‌ها کامل پخش می‌شن، نه پیش‌نمایش ۳۰ ثانیه‌ای',add_song:'افزودن آهنگ',my_songs:'آهنگ‌های من',my_songs_sub:'آهنگ‌هایی که خودت اضافه کردی — نسخه کامل از یوتیوب',my_songs_empty:'هنوز آهنگی اضافه نکردی. روی + بزن و اولین آهنگت رو اضافه کن.',custom_link_ph:'لینک یوتیوب (اختیاری)',custom_title_ph:'اسم آهنگ',custom_artist_ph:'خواننده (اختیاری)',custom_add:'افزودن',custom_added:'🎵 آهنگ به «آهنگ‌های من» اضافه شد',custom_need:'لینک یوتیوب بذار یا اسم آهنگ رو بنویس',custom_modal_title:'آهنگ خودت رو اضافه کن',src_finding:'در حال یافتن بهترین منبع پخش…',sleep_timer:'تایمر خواب',sleep_on:'🌙 خواب: {n} دقیقه',sleep_off:'تایمر خواب خاموش شد',sleep_done:'🌙 تایمر خواب تموم شد — شب بخیر!',share_card:'کارت اشتراک',share_card_fail:'کارت اشتراک ساخته نشد',lyrics:'متن آهنگ',daily_mix:'میکس روزانه تو',daily_mix_sub:'شخصی‌سازی‌شده بر اساس سلیقه‌ات — با گوش دادنت تازه می‌شه',autoplay:'پخش خودکار مشابه',ap_on:'پخش خودکار روشنه — آهنگ‌های مشابه ادامه پیدا می‌کنن',ap_off:'پخش خودکار خاموش شد',download:'دانلود',downloaded:'دانلود شده',dl_done:'دانلود شد — آفلاین در دسترسه 🎧',dl_removed:'دانلود حذف شد',dl_fail:'دانلود نشد — پیش‌نمایش در دسترس نیست',mixlab:'آزمایشگاه میکس',mixlab_sub:'اسلایدرها رو روی حس‌وحالت تنظیم کن — پلی‌لیست خودش ساخته می‌شه',mix_energy:'انرژی',mix_dance:'رقص',mix_acoustic:'آکوستیک',mix_play:'پخش میکس',mix_chill:'آرام',mix_focus:'تمرکز',mix_party:'مهمانی',mix_romantic:'رمانتیک',mix_workout:'تمرین',recently_played:'ادامه‌ی گوش دادن',src_retrying:'در حال تلاش دوباره برای منبع پخش…',src_failed_skip:'منبع پخش این آهنگ پیدا نشد؛ می‌ریم آهنگ بعدی 🎵',toast_pl_created:'✅ پلی‌لیست «{n}» ساخته شد',toast_pl_added:'✅ به «{n}» اضافه شد',toast_pl_exists:'قبلاً تو این پلی‌لیست هست ℹ️',toast_pl_deleted:'🗑️ پلی‌لیست حذف شد',toast_fusion_saved:'💾 پلی‌لیست فیوژن ذخیره شد!',toast_roulette:'🎡 شانس، {c} رو انتخاب کرد!',fusion_result:'نتیجه آزمایشگاه فیوژن',fusion_mix:'ترکیب «{a}» با «{b}» — صدایی که قبلاً وجود نداشت. تو اختراعش کردی!',fusion_playlist:'پلی‌لیست فیوژن',save_playlist:'💾 ذخیره به‌عنوان پلی‌لیست',pl_header_add:'افزودن به پلی‌لیست',pl_make_first:'هنوز پلی‌لیستی نداری — پایین یکی بساز:',remove_song:'حذف آهنگ',delete_q:'پلی‌لیست «{n}» حذف شود؟',new_pl_title:'پلی‌لیست جدید',add_pl_title:'افزودن به پلی‌لیست',shuffle_play:'پخش شانسی',tracks_word:'آهنگ',search_none:'چیزی پیدا نشد 😕',level_xp:'سطح {l} • {x} XP',story_stats:'پخش: {p} بار • امتیاز موزیک‌لند: {s}',phrase_title:'عبارت موسیقی ',phrase_sub:'این عبارت رو یاد بگیر — اینجوری اهل اون کشور از موسیقی حرف می‌زنن!',typed_mood:'آهنگ',decade_word:'دهه {d}',genre_country_n:'{n} کشور',genre_best:'برترین: {t}',mood_top:'برترین {a} • {n} آهنگ',followers_word:'دنبال‌کننده',globe_pick_sub:'۳۰ کشور منتظرتن',live_nav:'چارت زنده',hero_top:'بهترین آهنگ همین حالا',hero_chart:'مشاهده چارت زنده',live_eyebrow:'چارت‌ها — به‌روز زنده',live_sub:'چارت‌های واقعی ترکیب‌شده از Deezer و Apple Music — با تغییر پلتفرم‌ها خودکار به‌روز می‌شن.',tab_day:'امروز',tab_week:'این هفته',tab_month:'این ماه',src_day:'چارت Apple Music · Deezer جهانی',src_week:'چارت Apple Music (US·GB) · Deezer جهانی',src_month:'چارت Apple Music پنج کشور · چارت ژانری Deezer',chart_top_day:'آهنگ‌های برتر امروز',chart_top_week:'آهنگ‌های برتر این هفته',chart_top_month:'آهنگ‌های برتر این ماه',live_updated_now:'● زنده • همین الان به‌روز شد',live_updated_min:'● زنده • {n} دقیقه پیش به‌روز شد',live_updated_hr:'● زنده • {n} ساعت پیش به‌روز شد',live_refresh:'به‌روزرسانی',live_loading:'در حال دریافت چارت زنده…',live_fail:'چارت زنده الان در دسترس نیست — آخرین نسخه ذخیره‌شده نمایش داده می‌شه.',live_toast_ok:'📈 چارت‌ها به‌روز شدن — تازه از پلتفرم‌ها',live_country_na:'چارت زنده برای این کشور هنوز در دسترس نیست.',live_country_title:'آهنگ‌های برتر زنده',live_retry:'تلاش دوباره',tab_live:'چارت زنده',venues_nav:'مکان‌ها',venue_home_title:'مناسب فضای شما',venues_eyebrow:'برای کسب‌وکارها',venues_title:'موسیقی مناسب هر مکان',venues_sub:'مکانت رو انتخاب کن تا فوراً پلی‌لیست آهنگ‌های برترِ متناسب با فضای اون رو بگیری. با فیلتر حال‌وهوا، ژانر و کشور — مثل یه دی‌جی حرفه‌ای — ریزتنظیمش کن.',venue_top_tracks:'آهنگ برتر',vf_mood:'حال‌وهوا',vf_genre:'ژانر',vf_country:'کشور',vm_all:'همه حال‌وهواها',vm_happy:'شاد و پرانرژی',vm_light:'لایت و آرام',vm_focus:'تمرکز',vm_romantic:'رمانتیک',vm_party:'انرژی مهمانی',vc_iran:'فقط ایرانی',vc_world:'بین‌المللی',vc_specific:'کشور خاص…',vf_minmatch:'حداقل تطابق',vf_sort:'مرتب‌سازی',vs_match:'بهترین تطابق',vs_rated:'بالاترین امتیاز',vs_energy:'پرانرژی‌ترین',vs_calm:'آرام‌ترین',venue_matches:'{n} آهنگ با فیلترهای تو جوره',venue_empty:'هیچ آهنگی با این فیلترها جور نیست — حداقل تطابق رو کمتر کن.',venue_reset:'حذف همه فیلترها',venue_now_playing:'▶ در حال پخش: پلی‌لیست {v}',venue_strong:'آهنگ برترِ متناسب',venue_avg_match:'میانگین تطابق',venue_play_btn:'پخش پلی‌لیست مکان',venue_back:'همه مکان‌ها',admin_nav:'ادمین',admin_login_title:'ورود ادمین',admin_login_sub:'شماره موبایل یا ایمیل ادمین رو وارد کن تا پنل مدیریت باز بشه.',admin_ph:'شماره موبایل یا ایمیل',admin_login_btn:'ورود',admin_denied:'⛔ دسترسی رد شد — اطلاعات ادمین اشتباهه',admin_welcome:'👑 خوش برگشتی ادمین!',admin_panel:'پنل ادمین',admin_panel_title:'پنل مدیریت',admin_panel_sub:'مرکز فرماندهی موزیک‌لند شماست.',admin_logout:'خروج',admin_role:'مدیر سیستم',admin_stat_tracks:'آهنگ',admin_stat_countries:'کشور',admin_stat_venues:'مکان',admin_stat_liked:'آهنگ لایک‌شده',admin_stat_playlists:'پلی‌لیست',admin_stat_live:'آخرین بروزرسانی چارت زنده',admin_stat_top:'بهترین آهنگ کلی',admin_refresh_live:'بروزرسانی چارت زنده',admin_clear_cache:'پاک‌کردن کش چارت',admin_cache_cleared:'🗑️ کش چارت پاک شد — دیتا دوباره گرفته می‌شه',admin_locked:'این پنل فقط برای مدیر اپه.',admin_unlock_btn:'ورود ادمین',auth_brand_sub:'یه جهان، همه صداها',auth_login:'ورود',auth_signup:'ثبت‌نام',auth_name:'نام و نام خانوادگی',auth_contact:'شماره موبایل یا ایمیل',auth_pass:'رمز عبور',auth_pass_hint:'حداقل ۶ حرف',auth_login_btn:'ورود به موزیک‌لند',auth_signup_btn:'ساخت حساب',auth_admin_link:'من ادمینم',auth_err_fields:'همه فیلدها رو پر کن',auth_err_contact:'یه شماره معتبر (09xxxxxxxxx) یا ایمیل وارد کن',auth_err_pass:'رمز باید حداقل ۶ حرف باشه',auth_err_exists:'با این شماره/ایمیل قبلاً ثبت‌نام شده — وارد شو',auth_err_admin:'این شماره/ایمیل مخصوص مدیره',auth_err_invalid:'شماره/ایمیل یا رمز اشتباهه',auth_welcome:'🎉 به موزیک‌لند خوش اومدی {n}!',auth_logged_out:'خارج شدی. به امید دیدار!',auth_logout:'خروج',admin_pass_ph:'رمز ادمین',admin_change_pass:'تغییر رمز ادمین',admin_cur_pass:'رمز فعلی',admin_new_pass:'رمز جدید',admin_pass_changed:'✅ رمز ادمین تغییر کرد',admin_pass_wrong:'⛔ رمز فعلی اشتباهه',admin_pass_short:'رمز جدید باید حداقل ۶ حرف باشه',admin_use_panel:'این حساب مدیره — با رمز ادمین از بخش ورود ادمین وارد شو',otp_title:'کد تأیید',otp_sub:'یه کد ۶ رقمی به {c} فرستادیم',otp_ph:'کد ۶ رقمی',otp_verify:'تأیید',otp_resend:'ارسال دوباره کد',otp_resend_in:'ارسال دوباره تا {s} ثانیه',otp_sent:'📩 کد به {c} ارسال شد',otp_expired:'⌛ کد منقضی شده — کد جدید بگیر',otp_wrong:'⛔ کد اشتباهه',otp_too_many:'تلاش‌های زیادی انجام شد — کد جدید بگیر',otp_sms_demo:'پیامک آزمایشی · کد موزیک‌لند شما:',live_results:'نتایج زنده',stats_eyebrow:'DNA موسیقی تو',stats_title:'آمار شنیداری من',stats_sub:'رپد شخصی تو توی موزیک‌لند — با گوش‌دادنت بزرگ‌تر می‌شه.',stats_minutes:'دقیقه گوش‌داده‌شده',stats_plays:'مجموع پخش‌ها',stats_top_country:'کشور محبوب',stats_top_artist:'هنرمند محبوب',stats_xp:'تجربه',stats_top_tracks:'پرتکرارترین‌ها',stats_wrap:'رپد موزیک‌لند',stats_share_text:'🎧 من {m} موسیقی توی موزیک‌لند گوش دادم ({n} پخش)!',share_stats:'اشتراک آمارم',share_copied:'✅ لینک کپی شد',quiz_nav:'بازی حدس آهنگ',quiz_eyebrow:'آهنگ رو حدس بزن',quiz_title:'حدس آهنگ',quiz_sub:'پیش‌نمایش رو گوش کن و آهنگ رو حدس بزن. زنجیره درست‌ها امتیاز اضافه میاره!',quiz_loading:'در حال آماده‌سازی آهنگ…',quiz_listen:'برای شنیدن دوباره روی دکمه بزرگ بزن',quiz_question:'سوال',quiz_next:'سوال بعدی',quiz_correct:'✅ درست بود!',quiz_wrong:'❌ آهنگ درست این بود: {t}',quiz_start:'شروع بازی',quiz_best:'بهترین امتیاز',quiz_end:'بازی تموم شد!',quiz_again:'بازی دوباره',radio_btn:'رادیو',radio_toast:'📻 رادیو: {n}',save_venue_playlist:'ذخیره پلی‌لیست',venue_pl_saved:'✅ پلی‌لیست ذخیره شد: {n}',theme_label:'تم',admin_users_title:'کاربران ثبت‌نام‌شده',admin_users_empty:'هنوز کاربری نیست.',admin_user_deleted:'🗑️ کاربر حذف شد',install_app:'نصب برنامه',install_title:'موزیک‌لند رو روی گوشیت نصب کن',install_sub:'موزیک‌لند با آیکون خودش روی صفحه اصلی گوشیت میاد — تمام‌صفحه، مثل یه اپ واقعی. رایگان و سبک.',install_android:'اندروید — کروم',install_android_steps:'۱) روی «نصب اپ» بزن (یا از منوی مرورگر Install app رو انتخاب کن).\n۲) نصب رو تأیید کن.\n۳) تمومه! آیکون موزیک‌لند روی صفحه اصلیته.',install_ios:'آیفون — سافاری',install_ios_steps:'۱) دکمه اشتراک‌گذاری پایین صفحه رو بزن.\n۲) «Add to Home Screen» رو انتخاب کن.\n۳) «Add» رو بزن — موزیک‌لند روی صفحه اصلی گوشیت نصب شد!',install_now:'همین حالا نصب کن',install_done:'🎉 موزیک‌لند روی این گوشی نصب شد',logout_account:'خروج از حساب',logout_account_q:'برای تأیید، دوباره بزن',logout_hint:'هربار که خواستی می‌تونی حسابت رو عوض کنی — خارج شو و با یه شماره/ایمیل دیگه وارد شو.'}
};
const GENRE_EN = {'پاپ':'Pop','راک':'Rock','الکترونیک':'Electronic','سنتی':'Traditional','هیپ‌هاپ':'Hip-Hop','جاز':'Jazz','فلامنکو':'Flamenco','رجئتون':'Reggaeton','پاپ لاتین':'Latin Pop','کانتری':'Country','R&B':'R&B','ایندie':'Indie','ایندی':'Indie','شانسون':'Chanson','متال صنعتی':'Industrial Metal','راک صنعتی':'Industrial Rock','کراوت‌راک':'Krautrock','تلفیقی':'Fusion','بلوز':'Blues','سنتی/تلفیقی':'Traditional/Fusion','کلاسیک':'Classical','مردمی':'Folk','آفروبیت':'Afrobeat','سامبا':'Samba','تانگو':'Tango','کی‌پاپ':'K-Pop','پاپ کلاسیک':'Classic Pop','پاپ/رپ':'Pop/Rap','پاپ/سول':'Pop/Soul','پاپ/دنس':'Pop/Dance','پاپ/R&B':'Pop/R&B','پاپ آلترناتیو':'Alt Pop','R&B/پاپ':'R&B/Pop','ایندie راک':'Indie Rock','ایندی راک':'Indie Rock','new age':'New Age','نیوایج':'New Age','الکترونیک/هیپ‌هاپ':'Electronic/Hip-Hop','راک/پاپ':'Rock/Pop','پاپ/راک':'Pop/Rock','سول':'Soul','فانک':'Funk','دیسکو':'Disco','هیپ هاپ':'Hip-Hop','رپ':'Rap','هیپ‌هاپ/پاپ':'Hip-Hop/Pop','آلترناتیو':'Alternative','سینث‌پاپ':'Synth-Pop','world':'World','جهانی':'World','بوم‌با':'Boom Bap','ترپ':'Trap','رگی':'Reggae','دنس‌هال':'Dancehall','آمارپیiano':'Amapiano','آفروپاپ':'Afropop','بالاد':'Ballad','عاشقانه':'Romantic','محلی':'Folk','پاپ/فولک':'Pop/Folk','فولک':'Folk','راک آلترناتیو':'Alt Rock','متال':'Metal','هوی متال':'Heavy Metal','پانک':'Punk','بلوز/راک':'Blues Rock'};
function genreEN(g){ if(GENRE_EN[g]) return GENRE_EN[g]; if(String(g).toLowerCase().includes('indie')||String(g).includes('ایند')) return 'Indie'; return g; }
const DNA_KEYS = ['energy','dance','acoustic','electronic','traditional','modern'];
const DNA_LABELS = {en:{energy:'Energy',dance:'Danceability',acoustic:'Acoustic',electronic:'Electronic',traditional:'Traditional',modern:'Modern'},fa:{energy:'⚡ انرژی',dance:'💃 رقص',acoustic:'🎸 آکوستیک',electronic:'🎛️ الکترونیک',traditional:'🏺 سنتی',modern:'🚀 مدرن'}};
const MOODS = [
 {id:'energy',en:'High Energy',fa:'پرانرژی',subEn:'Workout & roads',subFa:'تمرین و جاده',g:'linear-gradient(135deg,#f59e0b,#ef4444)'},
 {id:'dance',en:'Dance Party',fa:'رقص و مهمونی',subEn:'Non-stop moves',subFa:'بی‌وقفه برقص',g:'linear-gradient(135deg,#ec4899,#8b5cf6)'},
 {id:'acoustic',en:'Acoustic',fa:'آکوستیک و آرام',subEn:'Guitar & soul',subFa:'گیتار و احساس',g:'linear-gradient(135deg,#10b981,#06b6d4)'},
 {id:'electronic',en:'Electronic',fa:'الکترونیک',subEn:'Future beats',subFa:'بیت‌های آینده',g:'linear-gradient(135deg,#06b6d4,#3b82f6)'},
 {id:'traditional',en:'Traditional',fa:'سنتی و اصیل',subEn:'Roots & heritage',subFa:'ریشه و هویت',g:'linear-gradient(135deg,#f59e0b,#92400e)'},
 {id:'modern',en:'Modern Hits',fa:'مدرن و تاپ',subEn:'Now\'s sound',subFa:'صدای نسل امروز',g:'linear-gradient(135deg,#7c3aed,#ec4899)'}
];
const REGIONS = [
 {id:'asia',flag:'🌏',g:'linear-gradient(135deg,#ef4444,#f59e0b)'},
 {id:'europe',flag:'🏰',g:'linear-gradient(135deg,#3b82f6,#06b6d4)'},
 {id:'americas',flag:'🗽',g:'linear-gradient(135deg,#8b5cf6,#ec4899)'},
 {id:'africa',flag:'🦁',g:'linear-gradient(135deg,#16a34a,#84cc16)'},
 {id:'oceania',flag:'🏝️',g:'linear-gradient(135deg,#0891b2,#14b8a6)'}
];
const PLATFORMS = [
 {id:'sp',name:'Spotify',color:'#1db954',g:'linear-gradient(135deg,#14532d,#1db954)'},
 {id:'ap',name:'Apple Music',color:'#fa2d48',g:'linear-gradient(135deg,#7f1d1d,#fa2d48)'},
 {id:'sc',name:'SoundCloud',color:'#ff7700',g:'linear-gradient(135deg,#7c2d12,#ff7700)'},
 {id:'bc',name:'Bandcamp',color:'#629aa9',g:'linear-gradient(135deg,#164e63,#2dd4bf)'}
];

// ---------- State ----------
const lang0 = localStorage.getItem('ml_lang') || 'en';
let state = {
  lang: (lang0==='fa'||lang0==='en') ? lang0 : 'en',
  view:'home', countryId:null, tab:'tracks', region:'all', libTab:'favs', openPlaylistId:null,
  favorites: arrOf(load('ml_favs',[])).filter(x=>typeof x==='string').map(normalizeKey),
  visited: arrOf(load('ml_visited',[])),
  playlists: arrOf(load('ml_playlists',[])).filter(p2=>p2&&typeof p2==='object').map((p2,i)=>({id:p2.id||('p'+i),name:String(p2.name||'Playlist'),icon:p2.icon||'♪',tracks:arrOf(p2.tracks)})),
  history: arrOf(load('ml_history',[])).filter(x=>typeof x==='string').map(normalizeKey),
  following: arrOf(load('ml_following',[])),
  downloads: (function(){ try{ const v=JSON.parse(localStorage.getItem('ml_downloads')||'{}'); return (v&&typeof v==='object'&&!Array.isArray(v))?v:{}; }catch(e){ return {}; } })(),
  queue:[], baseQueue:[], idx:0, contexts:{},
  current:null, playing:false, progress:0, timer:null, duration:210, real:false,
  shuffle:false, repeat:'off', volume: parseFloat(localStorage.getItem('ml_vol')||'0.8'),
  fusionA:'iran', fusionB:'japan', worldPlatform:'all', decade:2020,
  xp: parseInt(localStorage.getItem('ml_xp')||'0'),
  resultsKeys:[], pendingAddKey:null, livePeriod:'day', venueId:null,isAdmin:localStorage.getItem('ml_admin')==='1',currentUser:null,plays:{},listenSec:0,_lastListenTs:0,quizBest:+(localStorage.getItem('ml_quiz_best')||0), vf:{mood:'all',genre:'all',country:'all',countryId:'',minMatch:70,sort:'match',shuffle:false}
};
function normalizeKey(k){ if(typeof k!=='string') return k; if(k.indexOf('live:')===0) return k; if(k.indexOf('custom:')===0) return k; if(k.includes('|')) return k; const i=k.indexOf(':'); return i>-1 ? k.slice(0,i)+'|'+k.slice(i+1) : k; }
const keyOf = (cid,title)=> cid+'|'+title;
function parseKey(k){ k=normalizeKey(k); const i=k.indexOf('|'); return {cid:k.slice(0,i), title:k.slice(i+1)}; }
function getByKey(k){
  const key=normalizeKey(k);
  if(key.indexOf('live:')===0||key.indexOf('custom:')===0){ const tr=liveRegistry[key]; if(!tr) return null; return {t:tr, c:LIVE_PROXY, idx:-1}; }
  const {cid,title}=parseKey(key); const c=COUNTRIES.find(x=>x.id===cid); if(!c) return null; const idx=c.tracks.findIndex(t=>t.t===title); if(idx<0) return null; return {t:c.tracks[idx], c, idx};
}
function cName(c){ return state.lang==='fa' ? c.fa : c.en; }
function t(k){ return (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k] || k; }
function tf(k,vars){ let s=t(k); for(const key in (vars||{})) s=s.split('{'+key+'}').join(vars[key]); return s; }
function genreName(g){ return state.lang==='fa' ? g : genreEN(g); }
function artistGenre(g){ return String(g).split('/').map(x=>genreName(x.trim())).join(' / '); }
function dnaLabel(k){ return DNA_LABELS[state.lang][k] || k; }
function topDNAKey(d){ return Object.entries(d).sort((a,b)=>b[1]-a[1])[0][0]; }
function save(){
  localStorage.setItem('ml_favs', JSON.stringify(state.favorites));
  localStorage.setItem('ml_visited', JSON.stringify(state.visited));
  localStorage.setItem('ml_playlists', JSON.stringify(state.playlists));
  localStorage.setItem('ml_history', JSON.stringify(state.history));
  localStorage.setItem('ml_following', JSON.stringify(state.following));
  localStorage.setItem('ml_xp', state.xp);
  queueDataSync();
}
function toast(msg){ const el=$('#toast'); if(!el) return; el.textContent=msg; el.classList.add('show'); clearTimeout(el._h); el._h=setTimeout(()=>el.classList.remove('show'),2600); }
function addXP(n){ state.xp+=n; save(); renderPassport(); }
function avgScore(c){ return Math.round(c.tracks.reduce((s,x)=>s+mlScore(x.s),0)/c.tracks.length); }
function platformBar(label,val,color){ return `<span class="score-pill">${label} <span class="mini-bar"><i style="width:${val}%;background:${color}"></i></span> <b>${val}</b></span>`; }
function parseDur(d){ const p=String(d).split(':').map(Number); return p.length===2 && !isNaN(p[0]) ? p[0]*60+(p[1]||0) : 210; }
function fmtTime(s){ if(!isFinite(s)||s<0) s=0; return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'); }

// ---------- Media (artwork + preview via iTunes) ----------
let mediaCache = load('ml_media_v3', {});
let mediaPersistTimer=null;
function persistMedia(){ clearTimeout(mediaPersistTimer); mediaPersistTimer=setTimeout(()=>{ try{ const ks=Object.keys(mediaCache); if(ks.length>600) ks.slice(0,ks.length-600).forEach(k=>delete mediaCache[k]); localStorage.setItem('ml_media_v3', JSON.stringify(mediaCache)); }catch(e){} },400); }
const mediaPending=new Set(); const mediaQueue=[]; let mediaRunning=0;
let artObserver=null;
if(typeof IntersectionObserver!=='undefined'){
  artObserver=new IntersectionObserver(es=>{ es.forEach(e=>{ if(e.isIntersecting){ enqueueMedia(e.target.dataset.k); artObserver.unobserve(e.target); } }); },{rootMargin:'320px'});
}
function bindArts(scope){
  (scope||document).querySelectorAll('.art[data-k]:not([data-obs])').forEach(el=>{
    el.dataset.obs='1'; const k=el.dataset.k; if(!k) return;
    applyArtToEl(el,k);
    if(mediaCache[k] && mediaCache[k].done) return;
    if(artObserver) artObserver.observe(el); else enqueueMedia(k);
  });
}
function applyArtToEl(el,k){
  const m=mediaCache[k]; if(!m) return;
  if(m.art){ let img=el.querySelector('img.art-img'); if(!img){ img=document.createElement('img'); img.className='art-img'; img.alt=''; el.appendChild(img);} if(img.getAttribute('src')!==m.art) img.src=m.art; el.classList.add('loaded'); }
}
function applyArt(k){ $$(`.art[data-k="${selEsc(k)}"]`).forEach(el=>applyArtToEl(el,k)); }
function enqueueMedia(key){
  if(!key || (mediaCache[key]&&mediaCache[key].done)) { applyArt(key); return; }
  if(mediaPending.has(key)) return;
  mediaPending.add(key); mediaQueue.unshift(key); pumpMedia();
}
function pumpMedia(){ while(mediaRunning<5 && mediaQueue.length){ const k=mediaQueue.shift(); mediaRunning++; fetchMedia(k).then(()=>{ mediaRunning--; mediaPending.delete(k); pumpMedia(); }); } }
function matchScoreTitle(want,got){
  const w=String(want||'').split(' ').filter(Boolean); if(!w.length) return 0;
  const gs=new Set(String(got||'').split(' ')); let hit=0;
  w.forEach(x=>{ if(gs.has(x)) hit++; });
  return hit/w.length;
}
const genCoverCache={};
function genCover(tr){
  const key=(tr&&tr.a||'')+'|'+(tr&&tr.t||'');
  if(genCoverCache[key]!=null) return genCoverCache[key];
  let url='';
  try{
    const cv=document.createElement('canvas'); cv.width=300; cv.height=300;
    const x=cv.getContext('2d');
    if(x){
      let seed=parseInt(fnv1a(key,2166136261),16)>>>0;
      const rnd=()=>{ seed=(seed*1664525+1013904223)>>>0; return seed/4294967296; };
      const hue=Math.floor(rnd()*360);
      const grd=x.createLinearGradient(0,0,300,300);
      grd.addColorStop(0,'hsl('+hue+',72%,42%)');
      grd.addColorStop(.55,'hsl('+Math.round((hue+45+rnd()*40)%360)+',78%,32%)');
      grd.addColorStop(1,'hsl('+Math.round((hue+120+rnd()*60)%360)+',82%,20%)');
      x.fillStyle=grd; x.fillRect(0,0,300,300);
      for(let i=0;i<5;i++){ x.globalAlpha=.16+rnd()*.14; x.fillStyle='hsl('+Math.round(rnd()*360)+',85%,70%)'; x.beginPath(); x.arc(rnd()*300,rnd()*300,30+rnd()*90,0,7); x.fill(); }
      x.globalAlpha=1;
      x.strokeStyle='rgba(255,255,255,.14)'; x.lineWidth=10;
      [70,105,140].forEach(r=>{ x.beginPath(); x.arc(232,68,r,0,7); x.stroke(); });
      x.fillStyle='rgba(255,255,255,.92)';
      x.font='900 150px system-ui, -apple-system, sans-serif';
      x.textAlign='left';
      x.fillText(String((tr&&tr.a)||'?').trim().charAt(0).toUpperCase(),26,254);
      const sh=x.createLinearGradient(0,190,0,300); sh.addColorStop(0,'rgba(0,0,0,0)'); sh.addColorStop(1,'rgba(0,0,0,.35)');
      x.fillStyle=sh; x.fillRect(0,190,300,110);
      url=cv.toDataURL('image/jpeg',.72);
    }
  }catch(e){ url=''; }
  genCoverCache[key]=url;
  return url;
}
async function fetchMedia(key){
  const g=getByKey(key); if(!g){ mediaCache[key]={done:true}; return; }
  if(typeof fetch!=='function'){ mediaCache[key]={done:true}; persistMedia(); return; }
  const term=(g.t.a+' '+g.t.t).replace(/\s*(ft\.|feat\.|featuring).*$/i,'');
  const want=normKeyStr(g.t.t+' '+g.t.a);
  let art=null, preview=null, audiusFull=false;
  try{
    const r=await fetch('https://itunes.apple.com/search?term='+encodeURIComponent(term)+'&entity=song&limit=6');
    const j=await r.json(); const res=(j&&Array.isArray(j.results))?j.results:[];
    let best=null,bestSc=-1;
    res.forEach(it=>{ if(!it.previewUrl) return; const sc=matchScoreTitle(want,normKeyStr((it.trackName||'')+' '+(it.artistName||''))); if(sc>bestSc){bestSc=sc;best=it;} });
    if(best&&bestSc>=0.34){ preview=best.previewUrl; art=best.artworkUrl100?best.artworkUrl100.replace('100x100bb','300x300bb'):null; }
    if(res.length&&res[0]&&res[0].artworkUrl100&&!art) art=res[0].artworkUrl100.replace('100x100bb','300x300bb');
    if(!preview&&best) preview=best.previewUrl;
  }catch(e){}
  if(!preview){
    try{
      const r2=await fetch('https://api.deezer.com/search?q='+encodeURIComponent(term)+'&limit=6');
      const j2=await r2.json(); const res2=(j2&&Array.isArray(j2.data))?j2.data:[];
      let best=null,bestSc=-1;
      res2.forEach(it=>{ if(!it.preview) return; const sc=matchScoreTitle(want,normKeyStr((it.title||'')+' '+((it.artist&&it.artist.name)||''))); if(sc>bestSc){bestSc=sc;best=it;} });
      const pick=(best&&bestSc>=0.34)?best:(best||res2.find(x=>x.preview));
      if(pick){ preview=pick.preview; if(!art&&pick.album&&pick.album.cover_medium) art=pick.album.cover_medium; }
    }catch(e){}
  }
  if(!preview){
    try{
      const r3=await fetch('https://discoveryprovider.audius.co/v1/tracks/search?query='+encodeURIComponent(term)+'&limit=10&app_name=MusicLand');
      const j3=await r3.json(); const res3=(j3&&Array.isArray(j3.data))?j3.data:[];
      let bestA=null,bestScA=-1;
      res3.forEach(it=>{ if((it.duration||0)<60) return; const scA=matchScoreTitle(want,normKeyStr((it.title||'')+' '+((it.user&&it.user.name)||''))); if(scA>bestScA){bestScA=scA;bestA=it;} });
      if(bestA&&bestA.id&&bestScA>=0.34){
        preview='https://discoveryprovider.audius.co/v1/tracks/'+bestA.id+'/stream?app_name=MusicLand';
        audiusFull=true;
        if(!art&&bestA.artwork&&bestA.artwork['150x150']) art=bestA.artwork['150x150'];
      }
    }catch(e){}
  }
  if(!art) art=genCover(g.t);
  const exFull=mediaCache[key];
  if(exFull&&exFull.full&&exFull.preview){ if(!exFull.art&&art){ exFull.art=art; applyArt(key); } persistMedia(); if(state.current&&state.current.key===key) onMediaForCurrent(key); return; }
  mediaCache[key]={done:true,art:art,preview:preview,full:!!audiusFull,srcLabel:audiusFull?'AUDIUS':''};
  persistMedia(); applyArt(key);
  if(state.current && state.current.key===key) onMediaForCurrent(key);
}
function artHTML(key,g,sizeCls){
  const h=hashHue(g.t.t), m=mediaCache[key];
  const letter=esc((g.t.a||'?').trim().charAt(0).toUpperCase()||'?');
  return `<div class="art ${sizeCls||''} ${m&&m.art?'loaded':''}" data-k="${esc(key)}"><span class="art-fallback" style="background:linear-gradient(135deg,hsl(${h},64%,44%),hsl(${(h+55)%360},70%,28%))"><span class="art-letter">${letter}</span></span>${m&&m.art?`<img class="art-img" src="${m.art}" alt="" loading="lazy" decoding="async">`:''}</div>`;
}
function avatarHTML(name,cls){
  const h=hashHue(name);
  return `<div class="${cls||'avatar-md'}" style="background:linear-gradient(135deg,hsl(${h},65%,48%),hsl(${(h+60)%360},70%,38%))">${esc((name||'?').trim().charAt(0).toUpperCase())}</div>`;
}

// ---------- Audio engine ----------
let audio=null;
try{ audio = typeof Audio!=='undefined' ? new Audio() : null; }catch(e){ audio=null; }
if(audio){
  audio.preload='none';
  try{ audio.volume = isNaN(state.volume)?0.8:Math.min(1,Math.max(0,state.volume)); }catch(e){}
  audio.addEventListener('playing', ()=>{ state.real=true; { const ck=state.current&&state.current.key; if(!state.yt){ if(state.srcKind==='yt-audio'||state.srcKind==='cobalt') setSrcBadge('FULL SONG • YOUTUBE'); else if(ck&&mediaCache[ck]&&mediaCache[ck].full&&(audio.duration>=45||mediaCache[ck].srcLabel==='JAMENDO')) setSrcBadge('FULL SONG • '+(mediaCache[ck].srcLabel||'AUDIUS')); else if(state.srcKind!=='offline') setSrcBadge('PREVIEW 30s'); } } updatePlayerUI(); });
  audio.addEventListener('timeupdate', ()=>{ if(state.real && audio.duration){ state.progress=audio.currentTime; paintProgress(); bumpListen(); } });
  audio.addEventListener('loadedmetadata', ()=>{
    const ck=state.current&&state.current.key;
    if(audio.duration>0 && (state.srcKind==='yt-audio'||state.srcKind==='cobalt'||state.srcKind==='fullfile')) state.duration=audio.duration;
    if(ck && ck.indexOf('live:jam:')!==0 && state.srcKind==='fullfile' && audio.duration>0 && audio.duration<45){
      if(mediaCache[ck]){ mediaCache[ck].full=false; persistMedia(); }
      const g=getByKey(ck);
      if(g) kickYT(ck,g);
      tryCobaltPlay(ck);
    }
    if(state.real) updatePlayerUI();
  });
  audio.addEventListener('ended', ()=>{ if(state.current) onTrackEnded(); });
  audio.addEventListener('error', ()=>{
    if(state.srcKind==='cobalt'&&state.current){ state.srcKind=''; tryDirectAudio(state.current.key); return; }
    if(state.srcKind==='yt-audio'&&state.current){ tryDirectAudio(state.current.key); return; }
    if(state.real){ state.real=false; if(state.playing) startTimer(); }
  });
}
function loadReal(key,fromStart){
  if(state.srcKind==='offline'&&audio&&audio.dataset.key===key) return true;
  const m=mediaCache[key]; if(!audio || !m || !m.preview) return false;
  try{
    if(audio.dataset.key!==key){ audio.src=m.preview; audio.dataset.key=key; }
    state.srcKind=m.full?'fullfile':'preview';
    if(fromStart) audio.currentTime=0;
    const pr=audio.play(); if(pr && pr.catch) pr.catch(()=>{ state.real=false; });
    if(!state.yt) setSrcBadge(mediaCache[key]&&mediaCache[key].full?'FULL SONG • '+(mediaCache[key].srcLabel||'AUDIUS'):'PREVIEW 30s');
    return true;
  }catch(e){ return false; }
}
function upgradeToFullIfCurrent(key,force){
  if(!state.current||state.current.key!==key||!state.playing) return false;
  const m=mediaCache[key];
  if(!m||!m.full||!m.preview) return false;
  if(state.srcKind==='fullfile'&&audio&&audio.dataset.key===key&&state.real) return true;
  if(state.yt){
    if(state.ytOk&&!force) return false; // embed is audibly playing the full song — leave it
    try{ if(ytPlayer) ytPlayer.pauseVideo(); }catch(e){}
    state.yt=false;
  }
  return loadReal(key,true);
}
function onMediaForCurrent(key){
  if(!state.playing || state.real) return;
  if(state.progress<=12) loadReal(key,true);
}
// ---------- Full-song engine (YouTube) — official previews are 30s; YouTube gives the full track ----------
let ytPlayer=null, ytReady=false, ytScriptStarted=false, playToken=0, pendingYT=null;
let ytCache={}; try{ ytCache=JSON.parse(localStorage.getItem('ml_yt_cache')||'{}'); }catch(e){ ytCache={}; }
const YT_INSTANCES=['https://inv.nadeko.net','https://yewtu.be','https://invidious.nerdvpn.de','https://vid.puffyan.us','https://invidious.0011.lt','https://inv.tux.pizza','https://invidious.privacyredirect.com','https://iv.datura.network','https://invidious.jing.rocks','https://inv.us.projectsegfau.lt','https://invidious.slipfox.xyz','https://invidious.f5.si','https://yt.artemislena.eu','https://invidious.nadsuki.me','https://invidious.xhem.de'];
function saveYTCache(){ try{ localStorage.setItem('ml_yt_cache',JSON.stringify(ytCache)); }catch(e){} }
function setSrcBadge(txt){ const ps=$('#p-src'); if(ps){ ps.textContent=txt||''; ps.style.display=txt?'':'none'; } }
function ensureYT(){
  if(window.YT && window.YT.Player){ initYTPlayer(); return; }
  if(ytScriptStarted) return; ytScriptStarted=true;
  try{ const s=document.createElement('script'); s.src='https://www.youtube.com/iframe_api'; s.async=true; document.head.appendChild(s); }catch(e){}
}
function warmResolve(keys,n){
  try{
    (keys||[]).slice(0,n||6).forEach(k=>{ if(ytCache[k]||k.indexOf('live:jam:')===0) return; const g=getByKey(k); if(g) ytResolveList(g.t.t,g.t.a,k).catch(()=>{}); });
  }catch(e){}
}
const directState={};
function tryDirectAudio(key,preferredId){
  if(!key||!audio||!state.current||state.current.key!==key||state.yt) return;
  if(state.srcKind==='cobalt') return;
  const id=preferredId||ytCache[key]||(ytAlt[key]&&ytAlt[key][0]);
  if(!id) return;
  const st=directState[key]||(directState[key]={i:0});
  if(st.i>=YT_INSTANCES.length){ if(state.srcKind==='yt-audio'){ state.srcKind=''; const m=mediaCache[key]; if(m&&m.preview) loadReal(key,true); } return; }
  const url=YT_INSTANCES[st.i++]+'/latest_version?id='+encodeURIComponent(id)+'&itag=140';
  try{
    audio.dataset.key=key; state.srcKind='yt-audio'; state.real=false;
    audio.src=url;
    const pr=audio.play(); if(pr&&pr.catch) pr.catch(()=>tryDirectAudio(key,id));
    setSrcBadge('FULL SONG • YOUTUBE');
  }catch(e){ tryDirectAudio(key,id); }
}
function handleYtError(){
  const ck=state.current&&state.current.key;
  if(!ck) return;
  const deadId=ytCache[ck]||null;
  if(ck && ytCache[ck]){ delete ytCache[ck]; saveYTCache(); }
  if(upgradeToFullIfCurrent(ck,true)) return;
  if(state.yt){
    const alts=ytAlt[ck];
    if(alts&&alts.length){ const nx=alts.shift(); ytCache[ck]=nx; saveYTCache(); ytPlayId(nx,ck,playToken); return; }
    state.yt=false; setSrcBadge('');
    tryCobaltPlay(ck,deadId);
    if(state.srcKind==='yt-audio'||state.srcKind==='cobalt') return;
    if(mediaCache[ck] && mediaCache[ck].preview) loadReal(ck,true);
    else { enqueueMedia(ck); armSourceWatchdog(ck); }
  }
}
let ytDirectIframe=null, ytDirectReady=false, ytFacadeInstalled=false;
function ytDirectCmd(func,args){
  if(!ytDirectIframe||!ytDirectIframe.contentWindow) return;
  try{ ytDirectIframe.contentWindow.postMessage(JSON.stringify({event:'command',func:func,args:args}),'*'); }catch(e){}
}
function installYtDirect(firstId){
  if(ytFacadeInstalled||ytPlayer) return;
  const holder=$('#yt-holder'); if(!holder) return;
  ytFacadeInstalled=true;
  try{
    const ifr=document.createElement('iframe');
    ifr.setAttribute('allow','autoplay; encrypted-media; picture-in-picture');
    ifr.style.cssText='position:absolute;width:2px;height:2px;opacity:.01;pointer-events:none;border:0';
    holder.appendChild(ifr);
    ytDirectIframe=ifr;
    ytPlayer={
      _direct:true,_pos:0,_start:0,_playing:false,_dur:0,_pendingId:null,
      loadVideoById:function(id){ this._pendingId=id; this._pos=0; this._dur=0; if(ytDirectReady) ytDirectCmd('loadVideoById',[id]); },
      playVideo:function(){ this._playing=true; this._start=Date.now(); ytDirectCmd('playVideo',[]); },
      pauseVideo:function(){ if(this._playing) this._pos=this.getCurrentTime(); this._playing=false; ytDirectCmd('pauseVideo',[]); },
      seekTo:function(sec){ this._pos=+sec||0; this._start=Date.now(); ytDirectCmd('seekTo',[+sec,true]); },
      setVolume:function(v){ ytDirectCmd('setVolume',[+v]); },
      getCurrentTime:function(){ return this._pos+(this._playing?(Date.now()-this._start)/1000:0); },
      getDuration:function(){ return this._dur||state.duration||0; }
    };
    window.addEventListener('message',function(e){
      if(!ytDirectIframe||e.source!==ytDirectIframe.contentWindow) return;
      let msg; try{ msg=typeof e.data==='string'?JSON.parse(e.data):e.data; }catch(err){ return; }
      if(!msg||!msg.event) return;
      if(msg.event==='onReady'){
        ytDirectReady=true; ytReady=true;
        if(ytPlayer&&ytPlayer._pendingId){ const pid=ytPlayer._pendingId; ytPlayer._pendingId=null; ytDirectCmd('loadVideoById',[pid]); }
        if(pendingYT && state.current && pendingYT.key===state.current.key && pendingYT.tok===playToken){ const pn=pendingYT; pendingYT=null; ytPlayId(pn.id,pn.key,pn.tok); }
        else if(state.current && state.playing && ytCache[state.current.key]){ ytPlayId(ytCache[state.current.key],state.current.key,playToken); }
        else if(state.current && state.playing && state.yt){ try{ ytPlayer.playVideo(); }catch(err){} }
      } else if(msg.event==='onStateChange'){
        if(msg.info===0&&state.yt&&state.current) onTrackEnded();
        else if(msg.info===1&&ytPlayer){ ytPlayer._playing=true; ytPlayer._start=Date.now(); state.ytOk=true; }
        else if(msg.info===2&&ytPlayer){ ytPlayer._pos=ytPlayer.getCurrentTime(); ytPlayer._playing=false; }
      } else if(msg.event==='onError'){ handleYtError(); }
      else if(msg.event==='infoDelivery'&&msg.info&&ytPlayer){
        if(typeof msg.info.duration==='number'&&msg.info.duration>0) ytPlayer._dur=msg.info.duration;
      }
    });
    ifr.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(firstId||'')+'?enablejsapi=1&playsinline=1&controls=0&rel=0&modestbranding=1&autoplay=0';
  }catch(e){ ytPlayer=null; }
}
function initYTPlayer(){
  if(ytPlayer && !ytPlayer._direct) return;
  if(ytPlayer && ytPlayer._direct && state.yt) return;
  if(!window.YT || !window.YT.Player) return;
  if(!document.getElementById('yt-holder')) return;
  try{
    ytPlayer=new YT.Player('yt-holder',{
      width:'2',height:'2',
      playerVars:{playsinline:1,controls:0,modestbranding:1,rel:0},
      events:{
        onReady:()=>{
          ytReady=true;
          try{ ytPlayer.setVolume(Math.round((isNaN(state.volume)?0.8:state.volume)*100)); }catch(e){}
          if(pendingYT && state.current && pendingYT.key===state.current.key && pendingYT.tok===playToken){ const p=pendingYT; pendingYT=null; ytPlayId(p.id,p.key,p.tok); }
          else if(state.current && state.playing && ytCache[state.current.key]){ ytPlayId(ytCache[state.current.key],state.current.key,playToken); }
        },
        onStateChange:(e)=>{ if(e.data===1) state.ytOk=true; if(state.yt && state.current && e.data===0) onTrackEnded(); },
        onError:()=>{ handleYtError(); }
      }
    });
  }catch(e){ ytPlayer=null; }
}
window.onYouTubeIframeAPIReady=initYTPlayer;
const PIPED_INSTANCES=['https://piped.video','https://piped.adminforge.de','https://pipedapi.adminforge.de'];
let ytAlt={};
function ytResolveList(title,artist,key){
  return new Promise(resolve=>{
    if(ytCache[key]) return resolve([ytCache[key]]);
    ensureYT();
    const queries=[
      artist+' '+title+' official audio',
      artist+' '+title+' song',
      artist+' - '+title,
      title+' '+artist+' lyrics'
    ];
    const want=normKeyStr(artist+' '+title);
    let done=false;
    const finish=v=>{ if(!done){ done=true; resolve(v&&v.length?v:null); } };
    const deadline=setTimeout(()=>finish(null),9000);
    const prefLong=list=>{
      // prefer real-length videos whose title actually matches, over Shorts/clips/wrong uploads
      return list.map(x=>({id:x.id,long:(x.dur==null||x.dur>=45),sc:x.title?matchScoreTitle(want,normKeyStr(x.title)):0}))
        .sort((a,b)=>(b.long-a.long)||(b.sc-a.sc))
        .slice(0,3).map(x=>x.id);
    };
    const attempt=p=>{
      Promise.resolve(p).then(ids=>{
        if(ids&&ids.length&&!done){ ytCache[key]=ids[0]; saveYTCache(); clearTimeout(deadline); finish(ids); }
      }).catch(()=>{});
    };
    queries.forEach((qq,qi)=>{
      const q=encodeURIComponent(qq);
      const yts=qi<2?YT_INSTANCES.slice(0,10):YT_INSTANCES.slice(0,4);
      const pps=qi<2?PIPED_INSTANCES:PIPED_INSTANCES.slice(0,1);
      yts.forEach(base=>attempt(fetchJSON(base+'/api/v1/search?q='+q+'&type=video&fields=videoId,title,lengthSeconds',2500).then(r=>{
        const list=(Array.isArray(r)?r:[]).filter(x=>x&&x.videoId).map(x=>({id:x.videoId,dur:(typeof x.lengthSeconds==='number'?x.lengthSeconds:null),title:x.title||''}));
        if(list.length) return prefLong(list); throw new Error('empty');
      })));
      pps.forEach(base=>attempt(fetchJSON(base+'/search?q='+q+'&filter=videos',2500).then(r=>{
        const items=(r&&Array.isArray(r.items))?r.items:[];
        const list=items.map(x=>{ const m=String((x&&x.url)||'').match(/[?&]v=([\w-]{6,})/); return m?{id:m[1],dur:(typeof x.duration==='number'?x.duration:null),title:x.title||''}:null; }).filter(Boolean);
        if(list.length) return prefLong(list); throw new Error('empty');
      })));
    });
  });
}
function ytResolve(title,artist,key){ return ytResolveList(title,artist,key).then(ids=>ids&&ids.length?ids[0]:null); }
const cobaltInflight={};
async function tryCobaltPlay(key,preferredId){
  if(!key||!audio||!state.current||state.current.key!==key||state.yt) return;
  if(state.srcKind==='yt-audio'||state.srcKind==='cobalt') return;
  const id=preferredId||ytCache[key]||(ytAlt[key]&&ytAlt[key][0]);
  if(!id||cobaltInflight[key]) return;
  cobaltInflight[key]=true;
  state.srcKind='cobalt';
  let to=null;
  const fail=()=>{ cobaltInflight[key]=false; if(state.srcKind==='cobalt') state.srcKind=''; tryDirectAudio(key,id); };
  try{
    const ctrl=(typeof AbortController!=='undefined')?new AbortController():null;
    if(ctrl) to=setTimeout(()=>{ try{ctrl.abort();}catch(e){} },8000);
    const r=await fetch('https://api.cobalt.tools/',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({url:'https://www.youtube.com/watch?v='+id,downloadMode:'audio',audioFormat:'mp3'}),signal:ctrl?ctrl.signal:undefined});
    if(to)clearTimeout(to);
    const j=await r.json();
    cobaltInflight[key]=false;
    if(!j||!j.url||(j.status!=='tunnel'&&j.status!=='redirect')){ fail(); return; }
    if(!state.current||state.current.key!==key||state.yt){ if(state.srcKind==='cobalt') state.srcKind=''; return; }
    audio.dataset.key=key; state.srcKind='cobalt'; state.real=false;
    audio.src=j.url;
    if(state.playing){ const pr=audio.play(); if(pr&&pr.catch) pr.catch(()=>{ if(state.srcKind==='cobalt'){ state.srcKind=''; tryDirectAudio(key,id); } }); }
    setSrcBadge('FULL SONG • YOUTUBE');
  }catch(e){ if(to)clearTimeout(to); fail(); }
}
function parkPendingYT(id,key,tok){
  const pk={id:id,key:key,tok:tok}; pendingYT=pk;
  setTimeout(()=>{
    if(pendingYT===pk && state.current && state.current.key===key){
      pendingYT=null;
      tryCobaltPlay(key,id);
    }
  },4000);
}
function ytPlayId(id,key,tok){
  ensureYT();
  if(!ytPlayer) installYtDirect(id);
  if(ytPlayer && ytReady){
    try{ if(audio) audio.pause(); }catch(e){}
    try{
      ytPlayer.loadVideoById(id);
      state.yt=true; state.real=false;
      state.ytAt=Date.now(); state.ytOk=false;
      if(state.playing){ try{ ytPlayer.playVideo(); }catch(e){} }
      setSrcBadge('FULL SONG \u2022 YOUTUBE');
      startTimer(); updatePlayerUI();
    }catch(e){ parkPendingYT(id,key,tok); }
  } else {
    parkPendingYT(id,key,tok);
  }
}
function kickYT(key,g){
  playToken++; const tok=playToken;
  delete directState[key];
  try{ if(ytPlayer) ytPlayer.pauseVideo(); }catch(e){}
  state.yt=false; setSrcBadge('');
  ensureYT();
  ytResolveList(g.t.t,g.t.a,key).then(ids=>{
    if(!ids||!ids.length || tok!==playToken || !state.current || state.current.key!==key) return;
    if(mediaCache[key]&&mediaCache[key].full&&state.srcKind==='fullfile'&&state.real) return;
    ytAlt[key]=ids.slice(1);
    ytPlayId(ids[0],key,tok);
  }).catch(()=>{});
}
// Watchdog: a track must never sit silent. If no source (YouTube/preview)
// actually starts sounding, use the preview, retry YouTube, then move on.
function armSourceWatchdog(key){
  const w1=window.__ML_WD1||8000, w2=window.__ML_WD2||15500;
  setTimeout(()=>{
    if(!state.current||state.current.key!==key||!state.playing||state.real) return;
    if(state.yt){ if(!state.ytOk && state.ytAt && Date.now()-state.ytAt>4500) handleYtError(); return; }
    const m=mediaCache[key];
    if(m&&m.preview&&loadReal(key,true)) return;
    const g=getByKey(key); if(g) kickYT(key,g);
    setSrcBadge(t('src_retrying'));
  },w1);
  setTimeout(()=>{
    if(!state.current||state.current.key!==key||!state.playing||state.real) return;
    if(state.yt){ if(!state.ytOk && state.ytAt && Date.now()-state.ytAt>4500) handleYtError(); return; }
    toast(t('src_failed_skip'));
    if(state.repeat==='one'||!state.queue.length){ stopPlayback(); return; }
    advance(1,true);
  },w2);
}
function startTimer(){
  clearInterval(state.timer);
  state.timer=setInterval(()=>{
    if(!state.playing || state.real) return;
    if(state.yt && ytPlayer){ try{ const ct=ytPlayer.getCurrentTime(); if(ct>=0) state.progress=ct; const dd=ytPlayer.getDuration(); if(dd>0) state.duration=dd; }catch(e){} }
    else state.progress+=1;
    bumpListen();
    if(state.sleepEnd){ if(Date.now()>=state.sleepEnd){ state.sleepEnd=0; state.sleepMins=0; paintSleep(); stopPlayback(); toast(t('sleep_done')); return; } paintSleep(); }
    highlightLyrics();
    if(state.progress>=state.duration){ state.progress=state.duration; paintProgress(); onTrackEnded(); return; }
    paintProgress();
  },1000);
}
function onTrackEnded(){
  if(!state.current) return;
  if(state.repeat==='one'){ restartCurrent(); return; }
  if(state.repeat==='off'&&state.idx>=state.queue.length-1&&autoplayOn){
    const more=similarTracks(state.current.t,14);
    if(more.length){ state.queue=state.queue.concat(more); state.baseQueue=(state.baseQueue||[]).concat(more); }
  }
  advance(1,true);
}
function restartCurrent(){
  state.progress=0;
  if(state.yt && ytPlayer){ try{ ytPlayer.seekTo(0,true); ytPlayer.playVideo(); }catch(e){} }
  else if(state.real && audio){ try{ audio.currentTime=0; const pr=audio.play(); if(pr&&pr.catch)pr.catch(()=>{}); }catch(e){} }
  else if(audio){ try{ audio.pause(); }catch(e){} }
  state.playing=true; updatePlayerUI(); paintProgress(); startTimer();
}

// ---------- Navigation (with history) ----------
let histStack=[], histIdx=-1;
let _lastShow={v:'',t:0};
function showView(v,push=true){
  state.view=v;
  toggleSidebar(false);
  { const _sb=$('#sidebar'); if(_sb) _sb.classList.remove('open'); const _bd=$('#side-backdrop'); if(_bd) _bd.classList.remove('open'); }
  $$('.view').forEach(el=>el.classList.remove('active'));
  const el=$('#view-'+v); if(el) el.classList.add('active');
  const map={country:'countries',results:'browse',venue:'venues',artist:'world'};
  const navKey=map[v]||v;
  $$('button[data-view]').forEach(b=>b.classList.toggle('active', b.dataset.view===navKey));
  try{ window.scrollTo({top:0,behavior:'smooth'}); }catch(e){ try{ window.scrollTo(0,0); }catch(e2){} }
  toggleSidebar(false);
  const _now=Date.now(); const _dup=(v===_lastShow.v && _now-_lastShow.t<80); _lastShow={v:v,t:_now};
  if(push && !_dup){ histStack=histStack.slice(0,histIdx+1); histStack.push(v); histIdx=histStack.length-1; }
  if(v==='world') renderWorld();
  if(v==='library') renderLibrary();
  if(v==='fusion'){ renderFusion(); renderMixLab(); }
  if(v==='browse') renderBrowse();
  if(v==='chart') renderChart();
  if(v==='venues') renderVenuesHome();
  if(v==='venue') renderVenueDetail();
  if(v==='admin') renderAdmin();
  if(v==='artist') renderArtistPage();
  if(v==='quiz') renderQuiz();
  if(v==='stats') renderStats();
}
document.addEventListener('click',e=>{ const b=e.target&&e.target.closest?e.target.closest('button[data-view]'):null; if(b) showView(b.dataset.view); });
document.addEventListener('click',e=>{
  const el=e.target; if(!el||!el.closest) return;
  if(el.closest('button,a,input,select,textarea,label,[onclick]')) return;
  const row=el.closest('[data-trackkey]'); if(!row) return;
  const k=row.dataset.trackkey; if(!k) return;
  const ctx=row.closest('#view-venue')?'venue':(row.closest('#view-artist')?'artist':null);
  playKey(enc(k),ctx);
});
function goBack(){ if(histIdx>0){ histIdx--; showView(histStack[histIdx],false); } else showView('home',false); }
function goFwd(){ if(histIdx<histStack.length-1){ histIdx++; showView(histStack[histIdx],false); } }
function toggleSidebar(open){
  const s=$('#sidebar'), b=$('#side-backdrop'); if(!s) return;
  s.classList.toggle('open', !!open); if(b) b.classList.toggle('open', !!open);
}
function openRegion(r){
  state.region=r;
  $$('#region-filters .chip').forEach(x=>x.classList.toggle('active', x.dataset.region===r));
  renderCountries(); showView('countries');
}

// ---------- Language ----------
function applyI18n(){
  document.documentElement.lang=state.lang;
  document.documentElement.dir = state.lang==='fa' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach(el=>{ if(el.id==='p-title'||el.id==='p-artist'){ if(state.current) return; } el.textContent=t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach(el=>{ el.placeholder=t(el.dataset.i18nPh); });
  const ll=$('#lang-label'); if(ll) ll.textContent = state.lang==='en' ? 'فارسی' : 'EN';
  document.title = state.lang==='fa' ? 'موزیک‌لند | کشف موسیقی جهان' : 'MusicLand — Discover the World\'s Music';
}
function toggleLang(){
  state.lang = state.lang==='en' ? 'fa' : 'en';
  localStorage.setItem('ml_lang', state.lang);
  applyI18n(); renderAll();
  toast(state.lang==='fa' ? '🌐 زبان: فارسی' : '🌐 Language: English');
}
function renderAll(){
  renderHome(); renderBrowse(); renderCountries(); renderSidePlaylists(); renderPassport(); renderLibrary(); renderFusion();
  if(state.view==='world') renderWorld();
  if(state.view==='venues') renderVenuesHome();
  if(state.view==='venue') renderVenueDetail();
  if(state.view==='admin') renderAdmin();
  if(state.view==='artist') renderArtistPage();
  if(state.view==='quiz') renderQuiz();
  if(state.view==='stats') renderStats();
  if(state.view==='country') renderCountryDetail();
  if(state.view==='results' && state.resultsKeys.length){
    $('#results-list').innerHTML=rowsForKeys(state.resultsKeys); bindArts();
  }
  if(state.view==='countries') renderCountries();
  renderNP(); updatePlayerUI(); bindArts(); updateAdminUI(); updateUserUI();
}

// ---------- Shared rows ----------
function trackRow(t,c,i,opts){
  opts=opts||{};
  if(t._live) return liveRow({key:t._key,tr:t,rank:t._rank||'–'},opts);
  const key=keyOf(c.id,t.t), sc=mlScore(t.s);
  const isFav=state.favorites.includes(key);
  const isCur=state.current && state.current.key===key;
  const g={t,c};
  return `<div class="track ${isCur?'playing':''}" data-trackkey="${esc(key)}">
    ${opts.rank!=null?`<span class="rank ${opts.rank<=3?'top':''}">${opts.rank}</span><span class="t-eq"><i></i><i></i><i></i><i></i></span>`:`<span class="t-eq"><i></i><i></i><i></i><i></i></span>`}
    <button class="t-play" onclick="playKey('${enc(key)}'${opts.ctx?`, '${opts.ctx}'`:''})" aria-label="Play">${icon(isCur&&state.playing?'pause':'play','sm')}</button>
    ${artHTML(key,g)}
    <div class="track-info"><b>${esc(t.t)}</b><span class="artist-link" onclick="openLiveArtist('${enc(t.a)}',0)">${esc(t.a)} • ${esc(cName(c))}</span></div>
    <span class="track-album">${esc(t.al)}</span>
    <div class="scores">${platformBar('Spotify',t.s.sp,'#1db954')}${platformBar('Apple',t.s.ap,'#fa2d48')}${platformBar('SoundCloud',t.s.sc,'#ff7700')}${platformBar('Bandcamp',t.s.bc,'#629aa9')}</div>
    <span class="track-dur">${t.d}</span>
    <span class="ml-badge" title="${I18N[state.lang].ml_score}">${sc}</span>
    <div class="row-actions">
      <button class="act-btn ${isFav?'liked':''}" data-favkey="${esc(key)}" onclick="toggleFavKey('${enc(key)}')" aria-label="Like">${icon('heart')}</button>
      <button class="act-btn" onclick="addToPlaylistFlow('${enc(key)}')" aria-label="Add">${icon('plus')}</button>
      ${opts.removePl?`<button class="act-btn" style="opacity:1" onclick="moveInPlaylist('${opts.removePl}','${enc(key)}',-1)" aria-label="Move up"><span style="display:inline-block;transform:rotate(180deg)">${icon('chev-d')}</span></button><button class="act-btn" style="opacity:1" onclick="moveInPlaylist('${opts.removePl}','${enc(key)}',1)" aria-label="Move down">${icon('chev-d')}</button><button class="act-btn" style="opacity:1" onclick="removeFromPlaylist('${opts.removePl}','${enc(key)}')" aria-label="Remove">${icon('x')}</button>`:''}
      <button class="act-btn" onclick="shareTrack('${enc(key)}')" aria-label="Share">${icon('share')}</button><button class="act-btn" onclick="showStory('${enc(key)}')" aria-label="Story">${icon('book')}</button>
    </div>
  </div>`;
}
function rowFor(enriched,opts){ const c=enriched.country; const tr=c.tracks.find(x=>x.t===enriched.t); return trackRow(tr,c,c.tracks.indexOf(tr),opts); }
function rowsFor(list,opts){ return list.length ? list.map((x,i)=>rowFor(x,opts&&opts.rank?{...opts,rank:i+1}:opts)).join('') : `<div class="empty">${t('search_none')}</div>`; }
function rowsForKeys(keys){
  const items=keys.map(getByKey).filter(Boolean);
  return items.length ? items.map(({t:tr,c,idx})=>trackRow(tr,c,idx)).join('') : `<div class="empty">${t('search_none')}</div>`;
}
function trendHTML(key){
  const h=hashHue(key); const kind=h%3;
  if(kind===0) return `<span class="trend up">▲ ${h%9+1}</span>`;
  if(kind===1) return `<span class="trend down">▼ ${h%7+1}</span>`;
  return `<span class="trend new">● NEW</span>`;
}

// ---------- HOME ----------
function greeting(){
  const h=new Date().getHours();
  if(h<5) return t('greet_night'); if(h<12) return t('greet_morning'); if(h<17) return t('greet_afternoon'); return t('greet_evening');
}
function moodTracks(id,n){
  return allTracks().filter(x=>x.country.dna[id]>=65).sort((a,b)=> b.country.dna[id]-a.country.dna[id] || b.score-a.score).slice(0,n||25);
}
function renderHomeHero(){
  const heroBox=$('#home-hero'); if(!heroBox) return;
  const dayItems=(liveData.day&&liveData.day.items)||[];
  if(dayItems.length){
    const it=dayItems[0], tr=it.tr;
    heroBox.innerHTML=`<div class="hero-card" style="--hero-h:${hashHue(tr.t)}">
      <div class="hero-art">${artHTML(it.key,{t:tr,c:null})}</div>
      <div class="hero-body">
        <span class="hero-eyebrow">${t('hero_top')} \u2022 ${esc(tr._src||'Live')}</span>
        <h3>${esc(tr.t)}</h3>
        <p>${esc(tr.a)} • ${icon('trend','xs')} ${tr.s&&tr.s.sp?tr.s.sp:''}</p>
        <div class="hero-actions">
          <button class="btn btn-hero-play" onclick="playKey('${enc(it.key)}','live:day')">${icon('play','sm')}${t('play')}</button>
          <button class="btn btn-ghost" onclick="showView('chart')">${icon('trend','sm')}${t('hero_chart')}</button>
        </div>
      </div>
    </div>`;
  } else {
    const hero=allTracks().slice().sort((a,b)=>b.score-a.score)[0];
    if(!hero){ heroBox.innerHTML=''; return; }
    const hk=keyOf(hero.country.id,hero.t);
    heroBox.innerHTML=`<div class="hero-card" style="--hero-h:${hashHue(hero.t)}">
      <div class="hero-art">${artHTML(hk,{t:hero,country:hero.country})}</div>
      <div class="hero-body">
        <span class="hero-eyebrow">${t('hero_top')}</span>
        <h3>${esc(hero.t)}</h3>
        <p>${esc(hero.a)} • ${esc(cName(hero.country))} • ${icon('trend','xs')} ${hero.score}</p>
        <div class="hero-actions">
          <button class="btn btn-hero-play" onclick="playKey('${enc(hk)}')">${icon('play','sm')}${t('play')}</button>
          <button class="btn btn-ghost" onclick="showView('chart')">${icon('trend','sm')}${t('hero_chart')}</button>
        </div>
      </div>
    </div>`;
  }
  bindArts(heroBox);
}
function renderHome(){
  const gr=$('#home-greeting'); if(gr) gr.textContent=greeting();
  const gs=$('#home-greet-sub'); if(gs) gs.textContent=t('greet_sub');
  renderHomeHero();
  renderHomeDailyMix();
  renderHomeRecent();
  const usedMoodKeys=new Set(), usedMoodArts=new Set();
  const artUrlOf=k=>{ const mm=mediaCache[k]; return mm&&mm.art?mm.art:''; };
  $('#home-moods').innerHTML=MOODS.map((m,mi)=>{
    const pool=moodTracks(m.id,8);
    const top=pool.find(x=>{ const k=keyOf(x.country.id,x.t); if(usedMoodKeys.has(k)) return false; const au=artUrlOf(k); return !au||!usedMoodArts.has(au); })||pool[0];
    const key=top?keyOf(top.country.id,top.t):'';
    if(key){ usedMoodKeys.add(key); const au=artUrlOf(key); if(au) usedMoodArts.add(au); }
    const name=state.lang==='fa'?m.fa:m.en, sub=state.lang==='fa'?m.subFa:m.subEn;
    return `<button class="quick-tile" style="--mood-h:${(mi*47)%360}" onclick="openMood('${m.id}')">
      <div class="qt-art">${top?artHTML(key,{t:top,country:top.country,t:top}):''}</div>
      <b>${name}</b>
      <span class="qt-play" onclick="event.stopPropagation();playMoodTop('${m.id}')">${icon('play','sm')}</span>
    </button>`;
  }).join('');
  let pool=allTracks();
  let personal=false;
  if(state.visited.length){ const p=pool.filter(x=>state.visited.includes(x.country.id)); if(p.length>=4){ pool=p; personal=true; } }
  pool=[...pool].sort((a,b)=>b.score-a.score).slice(0,10);
  state.contexts['made']=pool.map(x=>keyOf(x.country.id,x.t));
  const sub=$('#reco-sub'); if(sub) sub.textContent=personal?t('reco_personal'):t('reco_global');
  $('#rail-made').innerHTML=pool.map(x=>{
    const key=keyOf(x.country.id,x.t);
    const isCur=state.current&&state.current.key===key;
    return `<article class="cover-card ${isCur?'is-playing':''}" data-trackkey="${esc(key)}" onclick="playKey('${enc(key)}','made')">
      <div style="position:relative">${artHTML(key,{t:x,c:x.country})}
      <button class="card-play" aria-label="Play">${icon(isCur&&state.playing?'pause':'play')}</button></div>
      <div class="cover-meta"><b>${esc(x.t)}</b><span>${esc(x.a)} • ${esc(cName(x.country))} ${x.country.flag}</span></div>
    </article>`;
  }).join('');
  const feat=[...COUNTRIES].sort((a,b)=>avgScore(b)-avgScore(a)).slice(0,6);
  $('#home-countries').innerHTML=feat.map(countryCard).join('');
  const top=allArtists().slice(0,5);
  $('#home-top-artists').innerHTML=top.map((a,i)=>`
    <div class="leader-row" onclick="openCountry('${a.country.id}')">
      <span class="rank ${i<3?'top':''}">${i+1}</span>
      ${avatarHTML(a.n)}
      <div class="info"><b>${esc(a.n)} ${a.country.flag}</b><span>${esc(artistGenre(a.g))} • ${esc(cName(a.country))} • ${a.l} ${t('monthly')}</span></div>
      <span class="ml-badge">${a.s}</span>
    </div>`).join('');
  bindArts();
  renderLiveHome();
  renderHomeVenues();
}
function playMoodTop(id){
  const top=moodTracks(id,25);
  state.contexts['mood:'+id]=top.map(x=>keyOf(x.country.id,x.t));
  if(top.length) playKey(enc(keyOf(top[0].country.id,top[0].t)),'mood:'+id);
}

// ---------- BROWSE ----------
function genreCounts(){ const m={}; COUNTRIES.forEach(c=>c.genres.forEach(g=>{ m[g]=(m[g]||0)+1; })); return Object.entries(m).sort((a,b)=>b[1]-a[1]); }
function decadeList(){ const ys=allTracks().map(x=>x.y); const mn=Math.floor(Math.min(...ys)/10)*10, mx=Math.floor(Math.max(...ys)/10)*10; const o=[]; for(let d=mn;d<=mx;d+=10) o.push(d); return o; }
function tileArt(key,enriched){ return artHTML(key,{t:enriched,c:enriched.country}); }
function renderBrowse(){
  $('#browse-moods').innerHTML=MOODS.map(m=>{
    const top=moodTracks(m.id,3); const first=top[0];
    const name=state.lang==='fa'?m.fa:m.en, sub=state.lang==='fa'?m.subFa:m.subEn;
    return `<div class="cat-tile" style="background:${m.g}" onclick="openMood('${m.id}')">${first?`<span class="ci">${tileArt(keyOf(first.country.id,first.t),first)}</span>`:''}<b>${name}</b><span>${sub} • ${moodTracks(m.id,99).length} ${t('songs')}</span></div>`;
  }).join('');
  const gc=genreCounts().slice(0,12);
  $('#browse-genres').innerHTML=gc.map(([g,n])=>{
    const top=allTracks().filter(x=>x.country.genres.includes(g)).sort((a,b)=>b.score-a.score)[0];
    const tricky=esc(g).replace(/'/g,'%27');
    return `<div class="cat-tile" style="background:linear-gradient(135deg,#1e1b4b,#312e81)" onclick="openGenre('${tricky}')">${top?`<span class="ci">${tileArt(keyOf(top.country.id,top.t),top)}</span>`:''}<b>${esc(genreName(g))}</b><span>${tf('genre_country_n',{n})}</span></div>`;
  }).join('');
  $('#browse-regions').innerHTML=REGIONS.map(r=>{
    const rn=t('reg_'+r.id); const n=COUNTRIES.filter(c=>c.region===r.id).length;
    const top=allTracks().filter(x=>x.country.region===r.id).sort((a,b)=>b.score-a.score)[0];
    return `<div class="cat-tile" style="background:${r.g}" onclick="openRegion('${r.id}')">${top?`<span class="ci">${tileArt(keyOf(top.country.id,top.t),top)}</span>`:''}<b>${r.flag} ${rn}</b><span>${n} ${t('countries_w')}</span></div>`;
  }).join('');
  $('#browse-decades').innerHTML=decadeList().map(d=>{
    const n=allTracks().filter(x=>x.y>=d&&x.y<d+10).length;
    const top=allTracks().filter(x=>x.y>=d&&x.y<d+10).sort((a,b)=>b.score-a.score)[0];
    return `<div class="cat-tile" style="background:linear-gradient(135deg,#292524,#57534e)" onclick="openDecade(${d})">${top?`<span class="ci">${tileArt(keyOf(top.country.id,top.t),top)}</span>`:''}<b>${tf('decade_word',{d})}</b><span>${d}s • ${n} ${t('songs')}</span></div>`;
  }).join('');
  $('#browse-platforms').innerHTML=PLATFORMS.map(p=>{
    const top=[...allTracks()].sort((a,b)=>b.s[p.id]-a.s[p.id])[0];
    return `<div class="cat-tile" style="background:${p.g}" onclick="openPlatform('${p.id}')">${top?`<span class="ci">${tileArt(keyOf(top.country.id,top.t),top)}</span>`:''}<b>${p.name}</b><span>${tf('genre_best',{t:top.t})}</span></div>`;
  }).join('');
  bindArts();
  const tgl=$('#site-sources-toggle'); if(tgl) tgl.checked=siteSourcesOn;
  const tglS=$('#site-sources-toggle-side'); if(tglS) tglS.checked=siteSourcesOn;
  const ssc=$('#ss-card'); if(ssc) ssc.style.display=siteSourcesOn?'':'none';
}
function openResults(title,sub,tracks,ctxName){
  state.resultsKeys=tracks.map(x=>keyOf(x.country.id,x.t));
  state.contexts[ctxName||'results']=[...state.resultsKeys];
  $('#results-title').textContent=title;
  $('#results-sub').textContent=sub;
  $('#results-list').innerHTML=rowsFor(tracks,{ctx:ctxName||'results'});
  const rl=$('#results-live'); if(rl) rl.innerHTML='';
  showView('results'); bindArts();
}
function openMood(id){
  const m=MOODS.find(x=>x.id===id);
  const tracks=moodTracks(id,25);
  const name=state.lang==='fa'?m.fa:m.en, sub=state.lang==='fa'?m.subFa:m.subEn;
  openResults(name, sub+' • '+tracks.length+' '+t('songs'), tracks, 'mood:'+id);
}
function openGenre(encG){
  const g=dec(encG);
  const tracks=allTracks().filter(x=>x.country.genres.includes(g)).sort((a,b)=>b.score-a.score).slice(0,25);
  openResults(genreName(g), genreName(g)+' • '+tracks.length+' '+t('songs'), tracks, 'genre');
}
function openDecade(d){
  const tracks=allTracks().filter(x=>x.y>=d&&x.y<d+10).sort((a,b)=>b.score-a.score).slice(0,25);
  openResults(tf('decade_word',{d}), d+'–'+(d+9)+' • '+tracks.length+' '+t('songs'), tracks, 'decade');
}
function openPlatform(pid){
  const p=PLATFORMS.find(x=>x.id===pid);
  const tracks=[...allTracks()].sort((a,b)=>b.s[pid]-a.s[pid]).slice(0,25);
  openResults(p.name, t('chart_sub')+' • '+p.name, tracks, 'platform');
}
$('#results-playall').addEventListener('click', ()=>{ if(state.resultsKeys.length) playKey(enc(state.resultsKeys[0]),'results'); });

// ---------- COUNTRIES ----------
function countryCard(c){
  return `<article class="country-card" onclick="openCountry('${c.id}')">
    <div class="cc-top" style="background:linear-gradient(135deg,${c.c1},${c.c2})"><span class="flag">${c.flag}</span><span class="cc-score">★ ${avgScore(c)}</span></div>
    <div class="cc-body">
      <h3>${esc(cName(c))}</h3><div class="en">${state.lang==='fa'?c.en.toUpperCase():c.fa}</div>
      <div class="genres">${c.genres.slice(0,3).map(g=>`<span class="genre">${esc(genreName(g))}</span>`).join('')}</div>
      <div class="cc-meta"><span>${icon('note','xs')} ${c.tracks.length} ${t('songs')}</span><span>${c.artists.length} ${t('artists')}</span><span>⚡ ${c.dna.energy}</span></div>
      <button class="cc-btn">${state.lang==='fa'?'ورود به کشور ←':'Enter Country →'}</button>
    </div></article>`;
}
function renderCountries(){
  const q=($('#country-search')?.value||'').trim().toLowerCase();
  let list=COUNTRIES.filter(c=> state.region==='all' || c.region===state.region);
  if(q) list=list.filter(c=> c.fa.includes(q)||c.en.toLowerCase().includes(q)||c.genres.some(g=>g.toLowerCase().includes(q)||genreEN(g).toLowerCase().includes(q)));
  $('#countries-grid').innerHTML=list.length?list.map(countryCard).join(''):`<div class="empty">${t('search_none')}</div>`;
}
$$('#region-filters .chip').forEach(ch=> ch.addEventListener('click', ()=>{
  $$('#region-filters .chip').forEach(x=>x.classList.remove('active')); ch.classList.add('active');
  state.region=ch.dataset.region; renderCountries();
}));

// ---------- COUNTRY DETAIL ----------
function countryDesc(c){
  if(state.lang==='fa') return c.desc;
  const top=topDNAKey(c.dna), second=Object.entries(c.dna).sort((a,b)=>b[1]-a[1])[1][0];
  const gs=c.genres.slice(0,3).map(genreEN).join(', ');
  const vib = c.dna.dance>=78?'dancefloor-ready':c.dna.electronic>=78?'futuristic':c.dna.traditional>=75?'deeply rooted in heritage':c.dna.acoustic>=75?'intimate and acoustic':'genre-blending';
  return `The sound of ${c.en}: ${gs}. DNA-wise it's ${dnaLabel(top).toLowerCase()} (${c.dna[top]}) with strong ${dnaLabel(second).toLowerCase()} (${c.dna[second]}) — a ${vib} character.`;
}
function countryVibe(c){
  if(state.lang==='fa') return c.vibe;
  return c.dna.dance>=78?'Dancefloor-ready':c.dna.electronic>=78?'Futuristic':c.dna.traditional>=75?'Deep heritage':c.dna.acoustic>=75?'Intimate':c.dna.energy>=85?'Explosive':'Genre-blending';
}
function openCountry(id){
  state.countryId=id; state.tab='tracks';
  if(!state.visited.includes(id)){ state.visited.push(id); addXP(50); save(); toast(t('toast_stamp')); }
  renderCountryDetail(); showView('country');
}
function setTab(tab){ state.tab=tab; renderCountryDetail(); }
function toggleFollow(id){
  if(state.following.includes(id)){ state.following=state.following.filter(x=>x!==id); }
  else { state.following.push(id); addXP(20); }
  save(); renderCountryDetail();
  if(state.view==='library') renderLibrary();
}
function playCountry(id,shuffleIt){
  const c=COUNTRIES.find(x=>x.id===id); if(!c) return;
  const keys=c.tracks.map(x=>keyOf(c.id,x.t));
  state.contexts['country:'+id]=keys;
  if(shuffleIt && !state.shuffle){ state.shuffle=true; syncShuffleBtn(); }
  playKey(enc(keys[0]),'country:'+id);
}
function renderCountryDetail(){
  const c=COUNTRIES.find(x=>x.id===state.countryId); if(!c) return;
  const following=state.following.includes(c.id);
  const tabs=[['tracks',t('tab_tracks'),'note'],['artists',t('tab_artists'),'heart'],['dna',t('tab_dna'),'compass'],['time',t('tab_time'),'history'],['concerts',t('tab_concerts'),'pin'],['live',t('tab_live'),'trend']];
  // fix icons: use proper per tab
  const tabIcons={tracks:'note',artists:'library',dna:'compass',time:'history',concerts:'pin',live:'trend'};
  $('#country-detail').innerHTML=`
    <button class="see-all" onclick="showView('countries')"><svg class="ic sm flip"><use href="#i-chev-l"/></svg><span>${t('back')} — ${t('nav_countries')}</span></button>
    <div class="country-hero">
      <div class="ch-banner" style="background:linear-gradient(135deg,${c.c1},${c.c2})">
        <div class="ch-inner">
          <div class="ch-flag">${c.flag}</div>
          <h1>${esc(cName(c))} <span class="en-name">${state.lang==='fa'?c.en:c.fa}</span></h1>
          <p>${esc(countryDesc(c))}</p>
          <div class="ch-actions">
            <button class="btn btn-primary" onclick="playCountry('${c.id}',false)">${icon('play','sm')}${t('play')}</button>
            <button class="btn btn-ghost" onclick="playCountry('${c.id}',true)">${icon('shuffle','sm')}${t('shuffle')}</button>
            <button class="btn btn-ghost" onclick="startRadio('country','${c.id}')">${icon('radio','sm')}${t('radio_btn')}</button>
            <button class="btn ${following?'btn-grad':'btn-ghost'}" onclick="toggleFollow('${c.id}')">${icon(following?'check':'plus','sm')}${following?t('following'):t('follow')}</button>
          </div>
          <div class="ch-stats">
            <div class="ch-stat"><b>${avgScore(c)}/100</b><span>${t('ml_score')}</span></div>
            <div class="ch-stat"><b>${c.tracks.length}</b><span>${t('tab_tracks')}</span></div>
            <div class="ch-stat"><b>${c.artists.length}</b><span>${t('tab_artists')}</span></div>
            <div class="ch-stat"><b>${esc(c.capital)}</b><span>${t('capital')}</span></div>
            <div class="ch-stat"><b>${esc(countryVibe(c))}</b><span>${t('vibe')}</span></div>
          </div>
        </div>
      </div>
    </div>
    <div class="tabs">${tabs.map(([id,label])=>`<button class="tab ${state.tab===id?'active':''}" onclick="setTab('${id}')">${icon(tabIcons[id],'sm')}${label}</button>`).join('')}</div>
    <div id="panel-body" style="margin-top:18px"></div>`;
  const panel=$('#panel-body');
  if(state.tab==='tracks') panel.innerHTML=tracksHTML(c);
  else if(state.tab==='artists') panel.innerHTML=artistsHTML(c);
  else if(state.tab==='dna') panel.innerHTML=dnaHTML(c);
  else if(state.tab==='time'){ panel.innerHTML=timeHTML(c); bindTimeSlider(c); }
  else if(state.tab==='concerts') panel.innerHTML=concertsHTML(c);
  else if(state.tab==='live'){ panel.innerHTML=liveCountryHTML(c); loadCountryLive(c.id); }
  bindArts();
}
function tracksHTML(c){
  const ctx='country:'+c.id;
  state.contexts[ctx]=c.tracks.map(x=>keyOf(c.id,x.t));
  return `<div class="track-list">${c.tracks.map((tr,i)=>trackRow(tr,c,i,{ctx})).join('')}</div>
  <div class="phrase"><b>${icon('note','sm')} ${t('phrase_title')}${esc(cName(c))}:</b><br><b style="font-size:19px">${esc(c.phrase.t)}</b><p>${esc(c.phrase.m)} — ${t('phrase_sub')}</p></div>`;
}
function artistsHTML(c){
  return `<div class="artist-grid">${c.artists.map(a=>`
    <div class="artist">${avatarHTML(a.n,'avatar-lg')}
    <h4>${esc(a.n)}</h4><p>${esc(artistGenre(a.g))}</p><p>${a.l} ${t('monthly')}</p>
    <span class="score">${t('ml_score')}: ${a.s}</span></div>`).join('')}</div>`;
}
function radarPoints(d){ return DNA_KEYS.map((k,i)=>{ const a=(Math.PI*2*i/6)-Math.PI/2; return `${(100+Math.cos(a)*80*d[k]/100).toFixed(1)},${(100+Math.sin(a)*80*d[k]/100).toFixed(1)}`; }).join(' '); }
function dnaHTML(c){
  const d=c.dna;
  return `<div class="dna-wrap">
    <div class="card"><h3 style="margin-bottom:14px">${icon('compass','sm')} ${t('dna_title')} — ${esc(cName(c))}</h3>
      <svg viewBox="0 0 200 200" style="width:100%;max-width:290px;display:block;margin:0 auto">
        <polygon points="100,20 170,60 170,140 100,180 30,140 30,60" fill="none" stroke="rgba(255,255,255,.15)"/>
        <polygon points="100,55 140,78 140,122 100,145 60,122 60,78" fill="none" stroke="rgba(255,255,255,.1)"/>
        <polygon points="${radarPoints(d)}" fill="rgba(236,72,153,.35)" stroke="#ec4899" stroke-width="2"/>
        ${DNA_KEYS.map((k,i)=>{ const a=(Math.PI*2*i/6)-Math.PI/2; return `<circle cx="${(100+Math.cos(a)*80*d[k]/100).toFixed(1)}" cy="${(100+Math.sin(a)*80*d[k]/100).toFixed(1)}" r="4" fill="#fff"/>`; }).join('')}
      </svg>
    </div>
    <div class="card">${DNA_KEYS.map(k=>`<div class="dna-row"><label>${dnaLabel(k)}</label><div class="bar"><i style="width:${d[k]}%"></i></div><b>${d[k]}</b></div>`).join('')}
      <p style="color:var(--muted);font-size:13.5px;line-height:1.9;margin-top:12px">💡 <b style="color:#fff">MusicLand:</b> ${state.lang==='fa'?`DNA صدا شخصیت موسیقی هر کشوره — ${c.fa} در «${dnaLabel(topDNAKey(d))}» قوی‌ترینه.`:`The Sound DNA is each country's musical fingerprint — ${c.en} is strongest in ${dnaLabel(topDNAKey(d))}.`}</p>
    </div></div>`;
}
function timeHTML(c){
  return `<div class="card">
    <h3>${icon('history','sm')} ${t('time_title')} — ${esc(cName(c))}</h3>
    <p style="color:var(--muted);margin:8px 0 18px;font-size:13.5px">${t('time_sub')}</p>
    <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
      <span class="decade-label" id="decade-label">${state.decade}s</span>
      <input type="range" class="time-slider" id="time-range" min="1950" max="2020" step="10" value="${state.decade}" style="flex:1;min-width:200px">
      <span style="color:var(--muted)">1950 → 2020</span>
    </div>
    <div id="time-result" style="margin-top:18px"></div>
  </div>`;
}
function bindTimeSlider(c){
  const r=$('#time-range'); if(!r) return;
  const upd=()=>{ state.decade=+r.value; $('#decade-label').textContent=state.decade+'s'; renderTimeResult(c); };
  r.addEventListener('input',upd); upd();
}
function renderTimeResult(c){
  const d=state.decade, ctx='country:'+c.id;
  const near=[...c.tracks].sort((a,b)=>Math.abs(a.y-d)-Math.abs(b.y-d)).slice(0,3);
  const era = d<1970?t('era1'):d<1990?t('era2'):d<2010?t('era3'):t('era4');
  $('#time-result').innerHTML=`<p style="margin-bottom:12px">${tf('in_decade',{d,c:cName(c),era})}</p>
  <div class="track-list">${near.map(tr=>trackRow(tr,c,c.tracks.indexOf(tr),{ctx})).join('')}</div>`;
  bindArts();
}
function concertsHTML(c){
  return `<div style="display:flex;flex-direction:column;gap:12px">${c.concerts.map(x=>{
    const parts=String(x.d).split(' ');
    return `<div class="concert"><div class="concert-date">${esc(parts.slice(0,2).join(' '))}<small>${esc(parts.slice(2).join(' ')||'')}</small></div>
    <div style="flex:1"><b>${esc(x.v)}</b><br><span style="color:var(--muted);font-size:12.5px">📍 ${esc(x.c)}</span></div>
    <button class="btn btn-ghost btn-sm" onclick="toast('${t('reminder_set')}')">${t('reminder_set').replace('🎟️ ','')}</button></div>`; }).join('')}</div>
  <p style="color:var(--muted);font-size:12.5px;margin-top:14px">📡 <b style="color:#fff">MusicLand Concert Radar:</b> ${t('concerts_note')}</p>`;
}

// ---------- WORLD ----------
function renderWorld(){
  const artists=allArtists(), podium=artists.slice(0,3);
  const order=[podium[1],podium[0],podium[2]];
  $('#world-podium').innerHTML=order.map(a=>{
    const rank=a===podium[0]?1:a===podium[1]?2:3;
    return `<div class="podium-card ${rank===1?'first':''}" onclick="openCountry('${a.country.id}')" style="cursor:pointer">
      <div class="podium-rank">${rank===1?'🥇':rank===2?'🥈':'🥉'}</div>
      ${avatarHTML(a.n,'avatar-lg')}
      <h3>${esc(a.n)}</h3><p style="color:var(--muted);font-size:12.5px">${a.country.flag} ${esc(cName(a.country))} • ${esc(artistGenre(a.g))}</p>
      <p style="margin-top:6px;font-size:13px">${a.l} ${t('monthly')}</p>
      <span class="ml-badge" style="margin-top:10px;display:inline-block">${t('ml_score')}: ${a.s}</span>
    </div>`; }).join('');
  $('#world-leader').innerHTML=artists.slice(0,15).map((a,i)=>`
    <div class="leader-row" onclick="openCountry('${a.country.id}')">
      <span class="rank ${i<3?'top':''}">${i+1}</span>
      ${avatarHTML(a.n)}
      <div class="info"><b>${esc(a.n)}</b><span>${a.country.flag} ${esc(cName(a.country))} • ${esc(artistGenre(a.g))} • ${a.l}</span></div>
      <span class="ml-badge">${a.s}</span>
    </div>`).join('');
  renderWorldTracks();
}
function renderWorldTracks(){
  let tracks=[...allTracks()].sort((a,b)=>b.score-a.score);
  if(state.worldPlatform!=='all'){ const k=state.worldPlatform; tracks.sort((a,b)=>b.s[k]-a.s[k]); }
  tracks=tracks.slice(0,20);
  state.contexts['world']=tracks.map(x=>keyOf(x.country.id,x.t));
  $('#world-tracks').innerHTML=tracks.map((x,i)=>{
    const key=keyOf(x.country.id,x.t);
    const isCur=state.current&&state.current.key===key;
    return `<div class="track ${isCur?'playing':''}" data-trackkey="${esc(key)}">
      <span class="rank ${i<3?'top':''}">${i+1}</span>
      <button class="t-play" onclick="playKey('${enc(key)}','world')" aria-label="Play">${icon('play','sm')}</button>
      ${artHTML(key,{t:x,c:x.country})}
      <div class="track-info"><b>${esc(x.t)}</b><span>${esc(x.a)} • ${esc(cName(x.country))} ${x.country.flag}</span></div>
      <span class="trend-wrap">${trendHTML(key)}</span>
      <div class="scores">${platformBar('Spotify',x.s.sp,'#1db954')}${platformBar('Apple',x.s.ap,'#fa2d48')}${platformBar('SoundCloud',x.s.sc,'#ff7700')}${platformBar('Bandcamp',x.s.bc,'#629aa9')}</div>
      <span class="track-dur">${x.d}</span>
      <span class="ml-badge">${x.score}</span>
      <div class="row-actions">
        <button class="act-btn ${state.favorites.includes(key)?'liked':''}" data-favkey="${esc(key)}" onclick="toggleFavKey('${enc(key)}')">${icon('heart')}</button>
        <button class="act-btn" onclick="addToPlaylistFlow('${enc(key)}')">${icon('plus')}</button>
      </div>
    </div>`; }).join('');
  bindArts();
}
$$('#platform-filters .chip').forEach(ch=> ch.addEventListener('click', ()=>{
  $$('#platform-filters .chip').forEach(x=>x.classList.remove('active')); ch.classList.add('active');
  state.worldPlatform=ch.dataset.platform; renderWorldTracks();
}));

// ---------- FUSION ----------
function renderFusion(){
  $('#fusion-a').innerHTML=COUNTRIES.map(c=>`<button class="pick ${state.fusionA===c.id?'sel':''}" onclick="pickFusion('A','${c.id}')"><span class="f">${c.flag}</span>${esc(cName(c))}</button>`).join('');
  $('#fusion-b').innerHTML=COUNTRIES.map(c=>`<button class="pick ${state.fusionB===c.id?'sel':''}" onclick="pickFusion('B','${c.id}')"><span class="f">${c.flag}</span>${esc(cName(c))}</button>`).join('');
  renderFusionResult();
}
function pickFusion(side,id){ if(side==='A') state.fusionA=id; else state.fusionB=id; renderFusion(); renderMixLab(); }
function renderFusionResult(){
  const A=COUNTRIES.find(c=>c.id===state.fusionA), B=COUNTRIES.find(c=>c.id===state.fusionB);
  if(!A||!B) return;
  const blend={}; DNA_KEYS.forEach(k=> blend[k]=Math.round((A.dna[k]+B.dna[k])/2));
  const mix=[{tr:A.tracks[0],c:A},{tr:B.tracks[0],c:B},{tr:A.tracks[1],c:A},{tr:B.tracks[1],c:B},{tr:A.tracks[2],c:A},{tr:B.tracks[2],c:B}].filter(x=>x.tr);
  state.contexts['fusion']=mix.map(x=>keyOf(x.c.id,x.tr.t));
  $('#fusion-result').innerHTML=`
    <div class="eyebrow">${t('fusion_result')} 🧪</div>
    <div class="fusion-name">${A.flag} ${esc(cName(A))} × ${B.flag} ${esc(cName(B))}</div>
    <p style="color:var(--muted);margin-top:8px;line-height:1.9">${tf('fusion_mix',{a:cName(A),b:cName(B)})} <b style="color:#fff">${A.en} × ${B.en}</b></p>
    <div class="dna-wrap" style="margin-top:18px">
      <div class="card"><svg viewBox="0 0 200 200" style="width:100%;max-width:250px;display:block;margin:0 auto">
        <polygon points="100,20 170,60 170,140 100,180 30,140 30,60" fill="none" stroke="rgba(255,255,255,.15)"/>
        <polygon points="${radarPoints(blend)}" fill="rgba(124,58,237,.4)" stroke="#7c3aed" stroke-width="2"/></svg>
        <p style="text-align:center;color:var(--muted);font-size:12.5px;margin-top:8px">${t('dna_title')}</p></div>
      <div>
        <h4 style="margin-bottom:10px">${icon('list','sm')} ${t('fusion_playlist')} (${mix.length} ${t('songs')})</h4>
        <div class="track-list">${mix.map(x=>trackRow(x.tr,x.c,x.c.tracks.indexOf(x.tr),{ctx:'fusion'})).join('')}</div>
        <button class="btn btn-grad" style="margin-top:16px" onclick="saveFusionPlaylist()">${t('save_playlist')}</button>
      </div>
    </div>`;
  bindArts();
}
function saveFusionPlaylist(){
  const A=COUNTRIES.find(c=>c.id===state.fusionA), B=COUNTRIES.find(c=>c.id===state.fusionB);
  const keys=[keyOf(A.id,A.tracks[0].t),keyOf(B.id,B.tracks[0].t),keyOf(A.id,A.tracks[1].t),keyOf(B.id,B.tracks[1].t),keyOf(A.id,A.tracks[2].t),keyOf(B.id,B.tracks[2].t)];
  state.playlists.unshift({id:'pl'+Date.now(), name:(state.lang==='fa'?'فیوژن ':'Fusion ')+cName(A)+' × '+cName(B), icon:'🧪', tracks:keys});
  save(); renderSidePlaylists(); toast(t('toast_fusion_saved'));
}

// ---------- LIBRARY ----------
function renderPassport(){
  const level=Math.floor(state.xp/200)+1, inLevel=state.xp%200;
  const set=(id,v)=>{ const el=$('#'+id); if(el) el.textContent=v; };
  set('passport-xp', state.xp); set('passport-level', level);
  set('passport-countries', state.visited.length); set('passport-favs', state.favorites.length);
  const bar=$('#passport-xp-bar'); if(bar) bar.style.width=(inLevel/200*100)+'%';
  const stamps=$('#passport-stamps'); if(stamps) stamps.innerHTML=COUNTRIES.map(c=>`<div class="stamp ${state.visited.includes(c.id)?'got':''}" title="${esc(cName(c))}">${c.flag}</div>`).join('');
  set('side-xp', tf('level_xp',{l:level,x:state.xp}));
  const badge=$('#lib-badge');
  if(badge){ const n=state.favorites.length; badge.style.display=n?'inline-block':'none'; badge.textContent=n; }
}
function plCoverHTML(pl){
  const first=pl.tracks.length?getByKey(pl.tracks[0]):null;
  if(first) return artHTML(keyOf(first.c.id,first.t.t),{t:first.t,c:first.c});
  return `<div class="art" style="width:56px;height:56px"><span class="art-fallback" style="background:linear-gradient(135deg,#312e81,#7c3aed)"><span class="art-letter">${pl.icon||'♪'}</span></span></div>`;
}
// ---------- My Songs: user-added custom tracks ----------
let customs=load('ml_customs',[]);
function persistCustoms(){ try{ localStorage.setItem('ml_customs',JSON.stringify(customs)); }catch(e){} }
function customTr(c){
  return {t:c.t,a:c.a||'',al:'',y:'',d:'0:30',p:'',s:{sp:88,ap:88,sc:88,bc:88},story:'',_live:true,_src:'My Song',_cover:'',_preview:'',_dur:30,_period:'custom'};
}
function registerCustoms(){
  customs.forEach(c=>{
    const key='custom:'+c.id;
    registerLive(key,customTr(c));
    if(mediaCache[key]) mediaCache[key].done=false;
    if(c.ytId){ ytCache[key]=c.ytId; }
  });
  try{ saveYTCache(); }catch(e){}
}
function extractYtId(txt){
  txt=String(txt||'');
  const m=txt.match(/[?&]v=([\w-]{6,})/)||txt.match(/youtu\.be\/([\w-]{6,})/)||txt.match(/youtube\.com\/(?:shorts|embed|live)\/([\w-]{6,})/);
  return m?m[1]:null;
}
async function ytVideoInfo(id){
  for(const base of YT_INSTANCES.slice(0,5)){
    try{
      const r=await fetchJSON(base+'/api/v1/videos/'+id+'?fields=title,author,lengthSeconds',3000);
      if(r&&(r.title||r.author)) return r;
    }catch(e){}
  }
  return null;
}
function openCustomModal(){ const m=$('#custom-modal'); if(m) m.classList.add('open'); }
async function submitCustomSong(){
  const linkEl=$('#custom-link'), tEl=$('#custom-title'), aEl=$('#custom-artist');
  const link=linkEl?linkEl.value.trim():'';
  let title=tEl?tEl.value.trim():'';
  let artist=aEl?aEl.value.trim():'';
  const ytId=extractYtId(link);
  if(!ytId&&!title){ toast(t('custom_need')); return; }
  if(ytId&&!title){
    const info=await ytVideoInfo(ytId);
    if(info){ title=info.title||title; if(!artist) artist=info.author||''; }
  }
  if(!title) title=artist||'YouTube';
  const id='c'+Date.now().toString(36);
  const c={id:id,t:title,a:artist,ytId:ytId||'',at:Date.now()};
  customs.unshift(c); persistCustoms();
  const key='custom:'+id;
  registerLive(key,customTr(c));
  if(mediaCache[key]) mediaCache[key].done=false;
  enqueueMedia(key);
  if(ytId){ ytCache[key]=ytId; saveYTCache(); }
  closeModal('custom-modal');
  if(linkEl)linkEl.value=''; if(tEl)tEl.value=''; if(aEl)aEl.value='';
  toast(t('custom_added'));
  addXP(15);
  renderLibrary();
}
function deleteCustom(id){
  customs=customs.filter(c=>c.id!==id); persistCustoms();
  const key='custom:'+id;
  delete liveRegistry[key];
  try{ localStorage.setItem('ml_live_reg',JSON.stringify(liveRegistry)); }catch(e){}
  delete mediaCache[key];
  renderLibrary();
}
function customRowHTML(key,tr,opts){
  opts=opts||{};
  const isCur=state.current&&state.current.key===key;
  const isFav=state.favorites.includes(key);
  return `<div class="track ${isCur?'playing':''}" data-trackkey="${esc(key)}">
    <button class="t-play" onclick="playKey('${enc(key)}')" aria-label="Play">${icon(isCur&&state.playing?'pause':'play','sm')}</button>
    ${artHTML(key,{t:tr,c:null})}
    <div class="track-info"><b>${esc(tr.t)}</b><span>${esc(tr.a||'—')}</span></div>
    <span class="source-chip">${esc(tr._src||'My Song')}</span>
    <div class="row-actions">
      <button class="act-btn ${isFav?'liked':''}" style="opacity:1" data-favkey="${esc(key)}" onclick="toggleFavKey('${enc(key)}')">${icon('heart')}</button>
      <button class="act-btn" style="opacity:1" onclick="addToPlaylistFlow('${enc(key)}')">${icon('plus')}</button>
      ${opts.removePl?`<button class="act-btn" style="opacity:1" onclick="moveInPlaylist('${opts.removePl}','${enc(key)}',-1)" aria-label="Move up"><span style="display:inline-block;transform:rotate(180deg)">${icon('chev-d')}</span></button><button class="act-btn" style="opacity:1" onclick="moveInPlaylist('${opts.removePl}','${enc(key)}',1)" aria-label="Move down">${icon('chev-d')}</button><button class="act-btn" style="opacity:1" onclick="removeFromPlaylist('${opts.removePl}','${enc(key)}')">${icon('x')}</button>`:''}
      <button class="act-btn" style="opacity:1" onclick="deleteCustom('${key.slice(7)}')" aria-label="Delete">${icon('trash')}</button>
    </div></div>`;
}
function keyRowHTML(key,opts){
  opts=opts||{};
  const g=getByKey(key); if(!g) return '';
  if(key.indexOf('custom:')===0) return customRowHTML(key,g.t,opts);
  if(key.indexOf('live:')===0) return liveRow({key:key,tr:g.t,rank:(opts.rank!=null?opts.rank:'')},{ctx:opts.ctx,removePl:opts.removePl});
  return trackRow(g.t,g.c,g.idx,opts);
}
function moveInPlaylist(plId,encKey,dir){
  const key=dec(encKey);
  const pl=(state.playlists||[]).find(p=>p.id===plId); if(!pl||!pl.tracks) return;
  const i=pl.tracks.indexOf(key); if(i<0) return;
  const j=i+dir; if(j<0||j>=pl.tracks.length) return;
  const tmp=pl.tracks[i]; pl.tracks[i]=pl.tracks[j]; pl.tracks[j]=tmp;
  save(); renderLibrary();
}
function renderLibrary(){
  renderPassport();
  $$('#lib-tabs .tab').forEach(tb=> tb.classList.toggle('active', tb.dataset.ltab===state.libTab));
  const box=$('#lib-content'); if(!box) return;
  if(state.libTab==='favs'){
    const favKeys=state.favorites.filter(k=>getByKey(k));
    box.innerHTML=favKeys.length?`<div class="track-list">${favKeys.map(k=>keyRowHTML(k)).join('')}</div>`:`<div class="empty">${t('no_favs')}</div>`;
  } else if(state.libTab==='history'){
    const histKeys=state.history.filter(k=>getByKey(k));
    box.innerHTML=histKeys.length?`<div class="track-list">${histKeys.map(k=>keyRowHTML(k)).join('')}</div>`:`<div class="empty">${t('no_history')}</div>`;
  } else if(state.libTab==='following'){
    const list=state.following.map(id=>COUNTRIES.find(c=>c.id===id)).filter(Boolean);
    box.innerHTML=list.length?`<div style="display:flex;gap:10px;flex-wrap:wrap">${list.map(c=>`<button class="follow-chip" onclick="openCountry('${c.id}')"><span style="font-size:22px">${c.flag}</span> ${esc(cName(c))} <span style="color:var(--muted);font-size:11.5px">★ ${avgScore(c)}</span></button>`).join('')}</div>`:`<div class="empty">${t('no_following')}</div>`;
  } else {
    if(state.openPlaylistId){
      const pl=state.playlists.find(p=>p.id===state.openPlaylistId);
      if(!pl){ state.openPlaylistId=null; return renderLibrary(); }
      const keyed=pl.tracks.map(k=>({key:k,g:getByKey(k)})).filter(x=>x.g);
      const ctx='pl:'+pl.id; state.contexts[ctx]=keyed.map(x=>x.key);
      const cover=keyed.length?artHTML(keyed[0].key,{t:keyed[0].g.t,c:keyed[0].g.c}):`<div class="art" style="width:150px;height:150px"><span class="art-fallback" style="background:var(--grad)"><span class="art-letter">${pl.icon||'♪'}</span></span></div>`;
      box.innerHTML=`
        <button class="see-all" onclick="closePlaylistView()"><svg class="ic sm flip"><use href="#i-chev-l"/></svg><span>${t('tab_playlists')}</span></button>
        <div style="display:flex;gap:22px;align-items:end;flex-wrap:wrap;margin:14px 0 20px">
          <div style="width:150px;height:150px;flex-shrink:0">${cover}</div>
          <div style="flex:1;min-width:200px">
            <div class="eyebrow">${state.lang==='fa'?'پلی‌لیست':'Playlist'}</div>
            <h2 style="font-size:32px;font-weight:800;margin:4px 0">${esc(pl.name)}</h2>
            <p style="color:var(--muted)">${tf('songs_count',{n:keyed.length})}</p>
            <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">
              <button class="btn btn-primary" onclick="playPlaylist('${pl.id}',false)">${icon('play','sm')}${t('play')}</button>
              <button class="btn btn-ghost" onclick="playPlaylist('${pl.id}',true)">${icon('shuffle','sm')}${t('shuffle')}</button>
            </div>
          </div>
        </div>
        <div class="track-list">${keyed.length?keyed.map(x=>keyRowHTML(x.key,{ctx,removePl:pl.id})).join(''):`<div class="empty">${t('no_playlists_lib')}</div>`}</div>`;
    } else {
      box.innerHTML=`
        <div class="pl-card" style="cursor:pointer;margin-bottom:12px" onclick="setLibTab('favs')">
          <span class="liked-tile">${icon('heart')}</span>
          <div style="flex:1"><h4>${t('liked_songs')}</h4><p>${tf('songs_count',{n:state.favorites.length})}</p></div>
          <span style="color:var(--muted)">${icon('chev-r','sm flip')}</span>
        </div>
        <div class="section-head" style="margin-top:22px"><div><h2 style="font-size:19px">${t('your_playlists')}</h2></div><button class="btn btn-ghost btn-sm" onclick="openCreatePlaylist()">${icon('plus','sm')}${t('new_playlist')}</button></div>
        ${state.playlists.length?`<div style="display:flex;flex-direction:column;gap:10px">${state.playlists.map(pl=>`
          <div class="pl-card">
            ${plCoverHTML(pl)}
            <div style="flex:1;min-width:0"><h4>${esc(pl.name)}</h4><p>${tf('songs_count',{n:pl.tracks.length})}</p></div>
            <button class="icon-btn ghost" onclick="playPlaylist('${pl.id}',false)" aria-label="Play">${icon('play')}</button>
            <button class="btn btn-ghost btn-sm" onclick="sharePlaylist('${pl.id}')">${icon('share','sm')}</button>
            <button class="btn btn-primary btn-sm" onclick="openPlaylistView('${pl.id}')">${state.lang==='fa'?'باز کردن':'Open'}</button>
            <button class="icon-btn ghost" onclick="deletePlaylist('${pl.id}')" aria-label="Delete">${icon('trash','sm')}</button>
          </div>`).join('')}</div>`:`<div class="empty">${t('no_playlists_lib')}</div>`}
        <div class="section-head" style="margin-top:26px"><div><h2 style="font-size:19px">${icon('plus','sm')} ${t('my_songs')}</h2><p>${t('my_songs_sub')}</p></div><button class="btn btn-primary btn-sm" onclick="openCustomModal()">${icon('plus','sm')}${t('add_song')}</button></div>
        ${customs.length?`<div class="track-list">${customs.map(c=>customRowHTML('custom:'+c.id,liveRegistry['custom:'+c.id]||customTr(c),{})).join('')}</div>`:`<div class="empty">${t('my_songs_empty')}</div>`}`;
    }
  }
  bindArts();
}
function setLibTab(tab){ state.libTab=tab; state.openPlaylistId=null; renderLibrary(); }
$$('#lib-tabs .tab').forEach(tb=> tb.addEventListener('click', ()=> setLibTab(tb.dataset.ltab)));
function closePlaylistView(){ state.openPlaylistId=null; renderLibrary(); }
function openPlaylistView(id){ state.openPlaylistId=id; state.libTab='playlists'; renderLibrary(); }
function playPlaylist(id,shuffleIt){
  const pl=state.playlists.find(p=>p.id===id); if(!pl||!pl.tracks.length) return;
  const ctx='pl:'+id; state.contexts[ctx]=[...pl.tracks];
  if(shuffleIt && !state.shuffle){ state.shuffle=true; syncShuffleBtn(); }
  playKey(enc(pl.tracks[0]),ctx);
}
function removeFromPlaylist(plId,encKey){
  const key=dec(encKey);
  const pl=state.playlists.find(p=>p.id===plId); if(!pl) return;
  pl.tracks=pl.tracks.filter(k=>k!==key);
  save(); renderSidePlaylists(); renderLibrary(); toast(t('toast_fav_rm'));
}
function deletePlaylist(id){
  const pl=state.playlists.find(p=>p.id===id);
  if(pl && confirm(tf('delete_q',{n:pl.name}))){
    state.playlists=state.playlists.filter(p=>p.id!==id);
    if(state.openPlaylistId===id) state.openPlaylistId=null;
    save(); renderSidePlaylists(); renderLibrary(); toast(t('toast_pl_deleted'));
  }
}
function renderSidePlaylists(){
  const box=$('#side-playlists'); if(!box) return;
  box.innerHTML=state.playlists.length
    ? state.playlists.slice(0,8).map(pl=>{
        const first=pl.tracks.length?getByKey(pl.tracks[0]):null;
        const thumb=first?`<span class="pl-ic">${artHTML(keyOf(first.c.id,first.t.t),{t:first.t,c:first.c})}</span>`:`<span class="pl-ic">${pl.icon||'♪'}</span>`;
        return `<button class="side-pl" onclick="openPlaylistFromSide('${pl.id}')">${thumb}<span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(pl.name)}</span><span class="cnt">${pl.tracks.length}</span></button>`; }).join('')
    : `<p class="side-empty">${t('no_playlists')}</p>`;
  bindArts(box);
}
function openPlaylistFromSide(id){ state.libTab='playlists'; state.openPlaylistId=id; showView('library'); }

// ---------- PLAYLIST MODAL ----------
function openCreatePlaylist(){
  state.pendingAddKey=null;
  $('#playlist-modal-title').textContent=t('new_pl_title');
  $('#playlist-modal-body').innerHTML=`<p>${state.lang==='fa'?'یه اسم برای پلی‌لیست جدیدت انتخاب کن:':'Choose a name for your new playlist:'}</p>`;
  const inp=$('#new-playlist-name'); if(inp){ inp.value=''; setTimeout(()=>inp.focus(),60); }
  $('#playlist-modal').classList.add('open');
}
function createPlaylistFromModal(){
  const name=($('#new-playlist-name').value||'').trim() || (state.lang==='fa'?'پلی‌لیست من':'My Playlist');
  const pl={id:'pl'+Date.now(), name, icon:'♪', tracks: state.pendingAddKey?[state.pendingAddKey]:[]};
  state.playlists.unshift(pl); save(); renderSidePlaylists();
  closeModal('playlist-modal');
  toast(tf('toast_pl_created',{n:name}));
  state.pendingAddKey=null;
  if(state.view==='library'){ state.libTab='playlists'; renderLibrary(); }
}
function addToPlaylistFlow(encodedKey){
  const key=dec(encodedKey); state.pendingAddKey=key;
  const g=getByKey(key);
  $('#playlist-modal-title').textContent=t('add_pl_title');
  $('#playlist-modal-body').innerHTML=`<p style="margin-bottom:12px">${g?`“${esc(g.t.t)}” — ${esc(g.t.a)}`:''}</p>`+
    (state.playlists.length
      ? state.playlists.map(pl=>`<button class="pl-pick" onclick="addKeyToPlaylist('${pl.id}')"><span>${pl.icon||'♪'}</span> ${esc(pl.name)} <span style="margin-inline-start:auto;color:var(--muted);font-size:12px">${tf('songs_count',{n:pl.tracks.length})}</span></button>`).join('')
      : `<p style="font-size:13px">${t('pl_make_first')}</p>`);
  $('#playlist-modal').classList.add('open');
}
function addKeyToPlaylist(plId){
  const pl=state.playlists.find(p=>p.id===plId); if(!pl||!state.pendingAddKey) return;
  if(!pl.tracks.includes(state.pendingAddKey)){ pl.tracks.push(state.pendingAddKey); save(); renderSidePlaylists(); toast(tf('toast_pl_added',{n:pl.name})); }
  else toast(t('toast_pl_exists'));
  closeModal('playlist-modal'); state.pendingAddKey=null;
  if(state.view==='library'){ state.libTab='playlists'; renderLibrary(); }
}
$('#new-playlist-name').addEventListener('keydown', e=>{ if(e.key==='Enter') createPlaylistFromModal(); });

// ---------- PLAYER CORE ----------
function shuffleArr(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function buildQueue(startKey){
  if(state.shuffle){
    const rest=state.baseQueue.filter(k=>k!==startKey);
    state.queue=[startKey,...shuffleArr(rest)];
    state.idx=0;
  } else {
    state.queue=[...state.baseQueue];
    state.idx=Math.max(0,state.queue.indexOf(startKey));
    if(state.idx===0 && state.queue[0]!==startKey) state.queue=[startKey]; // single fallback
  }
}
function playKey(encodedKey, ctxName, opts){
  opts=opts||{};
  const key=dec(encodedKey);
  const g=getByKey(key); if(!g) return;
  if(state.current && state.current.key===key && !opts.force){ togglePlay(); return; }
  if(ctxName && state.contexts[ctxName]) state.baseQueue=[...state.contexts[ctxName]];
  else if(!opts.fromQueue){
    if(!state.baseQueue.includes(key)){
      if(g.t._live){ const ld=liveData[g.t._period]; state.baseQueue=ld?ld.items.map(x=>x.key):[key]; }
      else state.baseQueue=g.c.tracks.map(x=>keyOf(g.c.id,x.t));
    }
  }
  if(opts.fromQueue){ state.queue=[...state.baseQueue]; state.idx=state.queue.indexOf(key); if(state.idx<0){ buildQueue(key); } }
  else buildQueue(key);
  state.current={key, t:g.t, country:g.c};
  state.duration=parseDur(g.t.d); state.progress=0; state.playing=true; state.real=false; state.yt=false; state.srcKind='';
  state.history=[key,...state.history.filter(k=>k!==key)].slice(0,20);
  state.plays[key]=(state.plays[key]||0)+1; saveStats();
  save();
  const m=mediaCache[key];
  if(m && m.preview && !ytCache[key]) loadReal(key,true); else enqueueMedia(key);
  tryDownloadedPlay(key);
  const isJam=key.indexOf('live:jam:')===0;
  if(isJam){ setSrcBadge('FULL SONG • JAMENDO'); }
  else { kickYT(key,g); armSourceWatchdog(key); setSrcBadge(t('src_finding')); }
  warmResolve(state.queue,6);
  warmSiteSources(state.queue.slice(1,7),6);
  if(!isJam){ tryMusicDelPlay(key,g); tryValaPlay(key,g); tryBehPlay(key,g); tryMusicfaPlay(key,g); tryUpPlay(key,g); tryAudiusPlay(key,g); tryArchivePlay(key,g); }
  if(audio){ try{ audio.dataset.key=''; }catch(e){} if(m&&m.preview){ try{audio.dataset.key=key;}catch(e){} } }
  updatePlayerUI(); startTimer(); addXP(10);
  toast(tf('toast_playing',{t:g.t.t,a:g.t.a}));
  syncPlayingUI(); renderNP();
}
function playByTitle(cid,encodedTitle){
  const g=getByKey(keyOf(cid,dec(encodedTitle))); if(g) playKey(enc(keyOf(cid,g.t.t)));
}
function shufflePlay(){
  const tracks=allTracks(); if(!tracks.length) return;
  state.baseQueue=tracks.map(x=>keyOf(x.country.id,x.t));
  state.contexts['all']=[...state.baseQueue];
  if(!state.shuffle){ state.shuffle=true; syncShuffleBtn(); }
  const pick=state.baseQueue[Math.floor(Math.random()*state.baseQueue.length)];
  playKey(enc(pick),'all');
  toast(t('quick_shuffle')+' 🎲');
}
function togglePlay(){
  if(!state.current){ toast(t('toast_pick')); return; }
  if(!state.playing && !state.real && !state.yt){
    state.playing=true;
    const k=state.current.key, g=getByKey(k);
    let started=false;
    if(mediaCache[k]&&mediaCache[k].preview) started=loadReal(k,false);
    if(!started&&g){ kickYT(k,g); armSourceWatchdog(k); setSrcBadge(t('src_finding')); }
    updatePlayerUI(); syncPlayingUI(); startTimer(); return;
  }
  state.playing=!state.playing;
  if(!state.playing){
    try{ if(audio) audio.pause(); }catch(e){}
    if(state.yt && ytPlayer){ try{ ytPlayer.pauseVideo(); }catch(e){} }
  } else {
    if(state.yt && ytPlayer && state.ytOk){ try{ ytPlayer.playVideo(); }catch(e){} }
    else if(state.yt && state.ytAt && Date.now()-state.ytAt>4500){ handleYtError(); }
    else if(state.yt && ytPlayer){ try{ ytPlayer.playVideo(); }catch(e){} }
    else if(audio){ try{ const pr=audio.play(); if(pr&&pr.catch)pr.catch(()=>{}); }catch(e){} }
  }
  updatePlayerUI(); syncPlayingUI(); startTimer();
}
function advance(dir,auto){
  if(!state.queue.length || !state.current) return;
  let ni=state.idx+dir;
  if(ni>=state.queue.length){
    if(auto && state.repeat==='off'){ stopPlayback(); return; }
    ni=0;
  }
  if(ni<0) ni=state.repeat==='all' ? state.queue.length-1 : 0;
  state.idx=ni;
  playKey(enc(state.queue[ni]),null,{fromQueue:true,force:true});
}
function nextTrack(){ advance(1,false); }
function prevTrack(){
  if(!state.current) return;
  if(state.progress>3){ restartCurrent(); return; }
  advance(-1,false);
}
function stopPlayback(){
  state.playing=false; state.progress=0;
  if(state.yt && ytPlayer){ try{ ytPlayer.pauseVideo(); }catch(e){} }
  if(audio){ try{ audio.pause(); }catch(e){} }
  updatePlayerUI(); paintProgress(); syncPlayingUI();
}
function toggleShuffle(){
  state.shuffle=!state.shuffle; syncShuffleBtn();
  toast(state.shuffle?t('shuffle_on'):t('shuffle_off'));
  if(state.current){
    const cur=state.current.key;
    if(state.shuffle){
      const rest=state.baseQueue.filter(k=>k!==cur);
      state.queue=[cur,...shuffleArr(rest)]; state.idx=0;
    } else {
      state.queue=[...state.baseQueue]; state.idx=Math.max(0,state.queue.indexOf(cur));
    }
    renderNP();
  }
}
function syncShuffleBtn(){ const b=$('#p-shuffle'); if(b) b.classList.toggle('on', state.shuffle); }
function cycleRepeat(){
  state.repeat = state.repeat==='off' ? 'all' : state.repeat==='all' ? 'one' : 'off';
  syncRepeatBtn();
  toast(state.repeat==='all'?t('repeat_all'):state.repeat==='one'?t('repeat_one'):t('repeat_off'));
}
function syncRepeatBtn(){
  const b=$('#p-repeat'), badge=$('#repeat-badge'); if(!b) return;
  b.classList.toggle('on', state.repeat!=='off');
  if(badge) badge.style.display = state.repeat==='one' ? 'grid' : 'none';
}
function toggleCurrentFav(){ if(state.current) toggleFavKey(enc(state.current.key)); else toast(t('toast_pick')); }
function paintProgress(){
  const r=$('#p-range'); if(!r) return;
  const max=state.real&&audio&&audio.duration?audio.duration:state.duration;
  r.max=max; r.value=Math.min(state.progress,max);
  const pct=max>0?(state.progress/max*100):0;
  r.style.setProperty('--fill', pct+'%');
  const cur=$('#p-cur'), tot=$('#p-tot');
  if(cur) cur.textContent=fmtTime(state.progress);
  if(tot) tot.textContent=fmtTime(max);
}
function updatePlayerUI(){
  const p=$('#player'); if(p) p.classList.toggle('playing', state.playing);
  const playBtn=$('#p-play');
  if(playBtn) playBtn.innerHTML=icon(state.playing?'pause':'play');
  if(state.current){
    $('#p-title').textContent=state.current.t.t;
    $('#p-artist').textContent=state.current.t.a+' • '+cName(state.current.country);
    const cov=$('#p-cover');
    cov.dataset.k=state.current.key; cov.removeAttribute('data-obs');
    const fb=cov.querySelector('.art-fallback');
    if(fb){ const h=hashHue(state.current.t.t); fb.style.background=`linear-gradient(135deg,hsl(${h},64%,44%),hsl(${(h+55)%360},70%,28%))`; const lt=fb.querySelector('.art-letter'); if(lt) lt.textContent=(state.current.t.a||'?').trim().charAt(0).toUpperCase(); }
    const img=cov.querySelector('img.art-img'); if(img) img.remove();
    cov.classList.remove('loaded');
    const m=mediaCache[state.current.key];
    if(m&&m.art){ const im=document.createElement('img'); im.className='art-img'; im.alt=''; im.src=m.art; cov.appendChild(im); cov.classList.add('loaded'); }
    else enqueueMedia(state.current.key);
    const like=$('#p-like'); if(like) like.classList.toggle('liked', state.favorites.includes(state.current.key));
  }
  paintProgress();
}
function syncPlayingUI(){
  const appEl=$('#app'); if(appEl) appEl.classList.toggle('is-playing', !!state.playing);
  $$('[data-trackkey]').forEach(row=>{
    const isCur=state.current && row.dataset.trackkey===state.current.key;
    row.classList.toggle('playing', !!isCur);
    row.classList.toggle('is-playing', !!(isCur&&state.playing));
    const use=row.querySelector('.t-play use, .card-play use');
    if(use) use.setAttribute('href', isCur&&state.playing ? '#i-pause' : '#i-play');
  });
}
$('#p-play').addEventListener('click', togglePlay);
$('#p-next').addEventListener('click', nextTrack);
$('#p-prev').addEventListener('click', prevTrack);
$('#p-cover').addEventListener('click', ()=>toggleNP(true));
const rangeEl=$('#p-range');
rangeEl.addEventListener('input', e=>{
  const v=+e.target.value; state.progress=v;
  if(state.yt && ytPlayer){ try{ ytPlayer.seekTo(v,true); }catch(err){} }
  else if(state.real && audio){ try{ audio.currentTime=v; }catch(err){} }
  paintProgress();
});
const volEl=$('#p-vol');
function paintVol(){ if(volEl){ volEl.value=state.volume; volEl.style.setProperty('--fill',(state.volume*100)+'%'); } }
volEl.addEventListener('input', e=>{
  state.volume=+e.target.value;
  if(audio){ try{ audio.volume=state.volume; }catch(err){} }
  if(ytPlayer){ try{ ytPlayer.setVolume(Math.round(state.volume*100)); }catch(err){} }
  localStorage.setItem('ml_vol', state.volume);
  volEl.style.setProperty('--fill',(state.volume*100)+'%');
}); paintVol();
let _swX=null,_swY=null;
const _plEl=$('#player');
if(_plEl){
  _plEl.addEventListener('touchstart',e=>{ const t=e.touches&&e.touches[0]; if(t){ _swX=t.clientX; _swY=t.clientY; } },{passive:true});
  _plEl.addEventListener('touchend',e=>{
    if(_swX==null) return;
    const t=e.changedTouches&&e.changedTouches[0];
    if(t){ const dx=t.clientX-_swX, dy=t.clientY-_swY; if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.6){ if(dx<0) nextTrack(); else prevTrack(); } }
    _swX=null;
  },{passive:true});
}
document.addEventListener('keydown', e=>{
  const tag=(e.target&&e.target.tagName)||'';
  if(e.key==='Escape'){ const appEl=$('#app'); if(appEl&&appEl.classList.contains('np-open')){ toggleNP(false); return; } $$('.modal.open,.modal-back.open').forEach(m=>m.classList.remove('open')); const sr=$('#search-results'); if(sr) sr.classList.remove('open'); toggleSidebar(false); return; }
  if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT') return;
  if(e.code==='Space'){ e.preventDefault(); togglePlay(); }
  else if(e.key==='ArrowRight'){ e.preventDefault(); seekBy(10); }
  else if(e.key==='ArrowLeft'){ e.preventDefault(); seekBy(-10); }
  else if(e.key==='n'||e.key==='N'){ nextTrack(); }
  else if(e.key==='p'||e.key==='P'){ prevTrack(); }
  else if(e.key==='f'||e.key==='F'){ toggleCurrentFav(); }
  else if(e.key==='s'||e.key==='S'){ toggleShuffle(); }
  else if(e.key==='r'||e.key==='R'){ cycleRepeat(); }
  else if(e.key==='m'||e.key==='M'){ state.volume=state.volume>0.05?0:0.8; if(audio){ try{audio.volume=state.volume;}catch(e){} } if(ytPlayer){ try{ytPlayer.setVolume(Math.round(state.volume*100));}catch(e){} } paintVol(); }
});
function seekBy(d){
  if(!state.current) return;
  const max=state.real&&audio&&audio.duration?audio.duration:state.duration;
  state.progress=Math.max(0,Math.min(max,state.progress+d));
  if(state.yt&&ytPlayer){ try{ ytPlayer.seekTo(state.progress,true); }catch(e){} }
  else if(state.real&&audio){ try{ audio.currentTime=state.progress; }catch(e){} }
  paintProgress();
}

// ---------- NOW PLAYING PANEL ----------
function toggleNP(force){
  const app=$('#app'); if(!app) return;
  const open = typeof force==='boolean' ? force : !app.classList.contains('np-open');
  app.classList.toggle('np-open', open);
  if(open){ renderNP(); bindArts(); }
  const qb=$('#p-queue-btn'); if(qb) qb.classList.toggle('on', open);
}
function cycleSleepTimer(){
  const opts=[0,5,10,15,30,60];
  const cur=opts.indexOf(state.sleepMins||0);
  const nx=opts[(cur+1)%opts.length];
  state.sleepMins=nx;
  state.sleepEnd=nx?Date.now()+nx*60000:0;
  paintSleep();
  toast(nx?tf('sleep_on',{n:nx}):t('sleep_off'));
  if($('#app')&&$('#app').classList.contains('np-open')) renderNP();
}
function paintSleep(){
  const b=$('#p-sleep'); if(!b) return;
  if(state.sleepEnd){ const m=Math.max(1,Math.ceil((state.sleepEnd-Date.now())/60000)); b.textContent='🌙 '+m+'m'; b.style.display=''; }
  else b.style.display='none';
}
function rrPath(x,a,b,w,h,r){ x.beginPath(); x.moveTo(a+r,b); x.arcTo(a+w,b,a+w,b+h,r); x.arcTo(a+w,b+h,a,b+h,r); x.arcTo(a,b+h,a,b,r); x.arcTo(a,b,a+w,b,r); x.closePath(); }
function wrapCardText(x,text,cx,y,maxW,lh,maxLines){
  const words=String(text||'').split(' '); const lines=[]; let line='';
  for(const wd of words){ const t2=line?line+' '+wd:wd; if(line&&x.measureText(t2).width>maxW){ lines.push(line); line=wd; } else line=t2; }
  if(line) lines.push(line);
  lines.slice(0,maxLines).forEach((ln,i)=>x.fillText(ln,cx,y+i*lh));
}
function downloadCard(cv){
  try{ const a=document.createElement('a'); a.download='musicland-now-playing.png'; a.href=cv.toDataURL('image/png'); document.body.appendChild(a); a.click(); a.remove(); }
  catch(e){ toast(t('share_card_fail')); }
}
function shareCard(){
  const cur=state.current; if(!cur){ toast(t('toast_pick')); return; }
  const tr=cur.t, hue=hashHue(tr.t);
  const cv=document.createElement('canvas'); cv.width=1080; cv.height=1080;
  const x=cv.getContext('2d'); if(!x){ toast(t('share_card_fail')); return; }
  const grd=x.createLinearGradient(0,0,1080,1080);
  grd.addColorStop(0,'hsl('+hue+',62%,30%)'); grd.addColorStop(1,'hsl('+((hue+60)%360)+',68%,14%)');
  x.fillStyle=grd; x.fillRect(0,0,1080,1080);
  x.globalAlpha=.10; x.fillStyle='#ffffff';
  [[130,170,240],[960,910,320],[900,130,140]].forEach(circ=>{ x.beginPath(); x.arc(circ[0],circ[1],circ[2],0,7); x.fill(); });
  x.globalAlpha=1;
  const finish=()=>{
    x.textAlign='center'; x.fillStyle='#ffffff';
    x.font='800 62px system-ui, -apple-system, sans-serif';
    wrapCardText(x,tr.t,540,772,920,74,2);
    x.font='500 40px system-ui, sans-serif'; x.fillStyle='rgba(255,255,255,.88)';
    x.fillText(String(tr.a||'').slice(0,48),540,884);
    x.font='700 34px system-ui, sans-serif'; x.fillStyle='rgba(255,255,255,.72)';
    x.fillText('🎵 MusicLand',540,982);
    try{
      cv.toBlob(b=>{
        if(b){ try{ const f=new File([b],'musicland.png',{type:'image/png'}); if(navigator.canShare&&navigator.canShare({files:[f]})){ navigator.share({files:[f]}).catch(()=>downloadCard(cv)); return; } }catch(e){} }
        downloadCard(cv);
      },'image/png');
    }catch(e){ downloadCard(cv); }
  };
  const drawLetter=()=>{ x.fillStyle='rgba(255,255,255,.16)'; rrPath(x,190,86,700,700,38); x.fill(); x.fillStyle='#ffffff'; x.font='800 320px system-ui, sans-serif'; x.textAlign='center'; x.fillText(String(tr.a||'?').trim().charAt(0).toUpperCase(),540,578); };
  const art=(mediaCache[cur.key]&&mediaCache[cur.key].art)||tr._cover||'';
  if(art){
    const img=new Image();
    try{ img.crossOrigin='anonymous'; }catch(e){}
    img.onload=()=>{ try{ x.save(); rrPath(x,190,86,700,700,38); x.clip(); x.drawImage(img,190,86,700,700); x.restore(); }catch(e){ drawLetter(); } finish(); };
    img.onerror=()=>{ drawLetter(); finish(); };
    try{ img.src=art; }catch(e){ drawLetter(); finish(); }
  } else { drawLetter(); finish(); }
}
// ---------- Lyrics (lyrics.ovh, cached) ----------
let lyricsCache={}; try{ lyricsCache=JSON.parse(localStorage.getItem('ml_lyrics_cache')||'{}'); }catch(e){ lyricsCache={}; }
function persistLyrics(){ try{ const ks=Object.keys(lyricsCache); if(ks.length>40) ks.slice(0,ks.length-40).forEach(k=>delete lyricsCache[k]); localStorage.setItem('ml_lyrics_cache',JSON.stringify(lyricsCache)); }catch(e){} }
function paintLyrics(){
  const sec=$('#np-lyrics'); if(!sec) return;
  if(!state.lyrics){ sec.innerHTML=''; return; }
  sec.innerHTML='<div class="np-sec"><h4>'+t('lyrics')+'</h4><div class="lyrics-box">'+state.lyrics.map((ln,i)=>'<p data-ln="'+i+'">'+(esc(ln)||'&nbsp;')+'</p>').join('')+'</div></div>';
  state.lyricsIdx=-1;
}
function highlightLyrics(){
  if(!state.lyrics||!state.lyrics.length) return;
  const dur=(state.real&&audio&&audio.duration)||state.duration||0; if(!dur) return;
  const idx=Math.min(state.lyrics.length-1,Math.max(0,Math.floor((state.progress/dur)*state.lyrics.length)));
  if(idx===state.lyricsIdx) return; state.lyricsIdx=idx;
  const box=$('#np-lyrics .lyrics-box'); if(!box) return;
  box.querySelectorAll('p').forEach(p=>p.classList.toggle('active',+p.dataset.ln===idx));
  const el=box.querySelector('p[data-ln="'+idx+'"]');
  if(el){ try{ el.scrollIntoView({block:'center',behavior:'smooth'}); }catch(e){} }
}
async function fetchLyrics(key){
  if(state.lyricsKey===key){ paintLyrics(); return; }
  state.lyricsKey=key; state.lyrics=null; state.lyricsIdx=-1;
  const sec=$('#np-lyrics'); if(sec) sec.innerHTML='';
  if(lyricsCache[key]){ state.lyrics=lyricsCache[key]; paintLyrics(); return; }
  const g=getByKey(key); if(!g) return;
  const clean=v=>String(v||'').replace(/\s*(ft\.|feat\.|featuring).*$/i,'').replace(/\(.*?\)|\[.*?\]/g,'').trim();
  const tries=[[clean(g.t.a),clean(g.t.t)],[g.t.a,clean(g.t.t)]];
  for(const pair of tries){
    if(state.lyricsKey!==key) return;
    try{
      const r=await fetch('https://api.lyrics.ovh/v1/'+encodeURIComponent(pair[0])+'/'+encodeURIComponent(pair[1]));
      if(!r||!r.ok) continue;
      const j=await r.json();
      if(j&&j.lyrics&&String(j.lyrics).trim()){
        const lines=String(j.lyrics).replace(/\r/g,'').trim().split('\n');
        lyricsCache[key]=lines; persistLyrics();
        if(state.lyricsKey===key){ state.lyrics=lines; paintLyrics(); }
        return;
      }
    }catch(e){}
  }
}
// ---------- Autoplay similar (endless listening) ----------
let autoplayOn=false; try{ autoplayOn=localStorage.getItem('ml_autoplay')==='1'; }catch(e){}
function toggleAutoplay(){
  autoplayOn=!autoplayOn;
  try{ localStorage.setItem('ml_autoplay',autoplayOn?'1':'0'); }catch(e){}
  toast(t(autoplayOn?'ap_on':'ap_off'));
  if($('#app')&&$('#app').classList.contains('np-open')) renderNP();
}
function similarTracks(tr,count){
  if(!tr) return [];
  const curKey=state.current?state.current.key:'';
  const g=curKey?getByKey(curKey):null;
  const fl=g?flavorOf(g.t,g.c):null;
  const inQueue=new Set(state.queue||[]);
  const pool=allTracks().filter(x=>{ const k=keyOf(x.country.id,x.t); return k!==curKey&&!inQueue.has(k); });
  pool.sort((a,b)=>{
    const fa=flavorOf(a,a.country), fb=flavorOf(b,b.country);
    const sa=(a.a===tr.a?30:0)+(fl&&fa&&fa.genre===fl.genre?14:0)+a.score*.5;
    const sb=(b.a===tr.a?30:0)+(fl&&fb&&fb.genre===fl.genre?14:0)+b.score*.5;
    return sb-sa;
  });
  const out=[], used={};
  for(const x of pool){ const an=normArtistName(x.a); if((used[an]||0)>=3) continue; used[an]=(used[an]||0)+1; out.push(keyOf(x.country.id,x.t)); if(out.length>=count) break; }
  return out;
}
// ---------- Daily Mix (personalized from your listening) ----------
function dailyMixKeys(){
  const profiles=[];
  const pushKey=k=>{ const g=getByKey(k); if(g) profiles.push(flavorOf(g.t,g.c)); };
  (state.favorites||[]).slice(0,20).forEach(pushKey);
  (state.history||[]).slice(0,20).forEach(pushKey);
  Object.keys(state.plays||{}).sort((a,b)=>((state.plays[b]||0)-(state.plays[a]||0))).slice(0,15).forEach(pushKey);
  const genreW={}; profiles.forEach(f=>{ if(f&&f.genre) genreW[f.genre]=(genreW[f.genre]||0)+1; });
  const scored=allTracks().map(x=>{
    const f=flavorOf(x,x.country); const k=keyOf(x.country.id,x.t);
    let sc=x.score*.45+(genreW[f.genre]||0)*9;
    if(state.favorites.includes(k)) sc+=18;
    if(state.plays[k]) sc+=Math.min(20,state.plays[k]*3);
    return {x:x,k:k,sc:sc};
  }).sort((a,b)=>b.sc-a.sc);
  const out=[], ac={};
  for(const it of scored){ const an=normArtistName(it.x.a); if((ac[an]||0)>=(out.length<3?1:2)) continue; ac[an]=(ac[an]||0)+1; out.push(it.k); if(out.length>=14) break; }
  return out;
}
function renderHomeDailyMix(){
  const box=$('#home-dailymix'); if(!box) return;
  const keys=dailyMixKeys();
  state.contexts['dailymix']=keys;
  box.innerHTML=`<div class="section-head"><div><h2>${icon('dice','sm')} ${t('daily_mix')}</h2><p>${t('daily_mix_sub')}</p></div><button class="see-all" onclick="playKey('${enc(keys[0])}','dailymix')">${icon('play','sm')}<span>${t('play_all')}</span></button></div>
  <div class="rail">${keys.slice(0,10).map(k=>{ const g=getByKey(k); if(!g) return ''; const isCur=state.current&&state.current.key===k; return `<article class="cover-card ${isCur?'is-playing':''}" data-trackkey="${esc(k)}" onclick="playKey('${enc(k)}','dailymix')"><div style="position:relative">${artHTML(k,{t:g.t,c:g.c})}<button class="card-play" aria-label="Play">${icon(isCur&&state.playing?'pause':'play')}</button></div><div class="cover-meta"><b>${esc(g.t.t)}</b><span>${esc(g.t.a)} • ${esc(cName(g.c))} ${g.c.flag}</span></div></article>`; }).join('')}</div>`;
  bindArts(box);
}
// ---------- Offline downloads ----------
const dlMem=new Map();
let _dlUrl=null;
function persistDownloads(){ try{ localStorage.setItem('ml_downloads',JSON.stringify(state.downloads||{})); }catch(e){} }
const DL_CACHE='ml-songs-v1';
function dlReq(key){ return 'https://songs.musicland/'+encodeURIComponent(key); }
async function dlPut(key,blob){
  try{
    if('caches' in window){
      const c=await caches.open(DL_CACHE);
      await c.put(dlReq(key), new Response(blob,{headers:{'Content-Type':blob.type||'audio/mpeg'}}));
      return true;
    }
  }catch(e){}
  dlMem.set(key,blob); return true;
}
async function dlGet(key){
  try{
    if('caches' in window){
      const c=await caches.open(DL_CACHE);
      const r=await c.match(dlReq(key));
      if(r) return await r.blob();
    }
  }catch(e){}
  return dlMem.get(key)||null;
}
async function dlDel(key){
  dlMem.delete(key);
  try{ if('caches' in window){ const c=await caches.open(DL_CACHE); await c.delete(dlReq(key)); } }catch(e){}
}
async function tryDownloadedPlay(key){
  try{
    const blob=await dlGet(key); if(!blob) return;
    if(!state.current||state.current.key!==key||!audio) return;
    if(_dlUrl){ try{ URL.revokeObjectURL(_dlUrl); }catch(e){} }
    _dlUrl=URL.createObjectURL(blob);
    audio.src=_dlUrl; audio.dataset.key=key;
    state.srcKind='offline';
    const pr=audio.play(); if(pr&&pr.catch) pr.catch(()=>{});
    setSrcBadge('OFFLINE');
  }catch(e){}
}
async function downloadToggle(encodedKey){
  const key=dec(encodedKey); const g=getByKey(key); if(!g) return;
  if(!state.downloads) state.downloads={};
  if(state.downloads[key]){
    delete state.downloads[key]; persistDownloads(); await dlDel(key);
    toast(t('dl_removed'));
  } else {
    let m=mediaCache[key];
    if(!(m&&m.preview)){ await fetchMedia(key); m=mediaCache[key]; }
    if(!(m&&m.preview)){ toast(t('dl_fail')); return; }
    try{
      const r=await fetch(m.preview);
      if(!r||!r.ok) throw new Error('dl');
      const blob=await r.blob();
      await dlPut(key,blob);
      state.downloads[key]=true; persistDownloads();
      addXP(5);
      toast(t('dl_done'));
    }catch(e){ toast(t('dl_fail')); return; }
  }
  if($('#app')&&$('#app').classList.contains('np-open')) renderNP();
}
// ---------- Mix Lab (taste sliders -> instant playlist) ----------
let mixState={energy:55,dance:50,acoustic:55};
const MIX_PRESETS={chill:{energy:25,dance:15,acoustic:82},focus:{energy:35,dance:20,acoustic:78},party:{energy:86,dance:92,acoustic:18},romantic:{energy:45,dance:35,acoustic:82},workout:{energy:93,dance:80,acoustic:14}};
function mixItems(){
  const t=mixState;
  return allTracks().map(x=>{
    const f=flavorOf(x,x.country);
    const dist=Math.sqrt(((f.dna.energy-t.energy)**2+(f.dna.dance-t.dance)**2+(f.dna.acoustic-t.acoustic)**2)/3);
    const fit=Math.max(0,100-dist*1.6);
    const match=Math.round(Math.min(99,fit*.72+x.score*.28));
    return {key:keyOf(x.country.id,x.t),tr:x,country:x.country,flavor:f,match:match,curated:match};
  }).sort((a,b)=>b.match-a.match||b.tr.score-a.tr.score).slice(0,24);
}
function mixListHTML(){
  const items=mixItems();
  state.contexts['venue']=items.map(it=>it.key);
  return items.map(venueRow).join('');
}
function updateMixList(){
  const list=$('#mixlab-list'); if(!list) return;
  list.innerHTML=mixListHTML();
  bindArts(list);
}
function mixSliderRow(k,label){
  return `<div class="filter-row"><span class="filter-label" style="min-width:74px">${label}</span><input type="range" class="mix-range" id="mix-${k}" min="0" max="100" value="${mixState[k]}" oninput="mixSet('${k}',this.value)" style="flex:1;max-width:320px"><b id="mix-${k}-val" style="min-width:36px;text-align:center">${mixState[k]}</b></div>`;
}
function renderMixLab(){
  const view=$('#view-fusion'); if(!view) return;
  let box=$('#mixlab');
  if(!box){ box=document.createElement('div'); box.id='mixlab'; view.appendChild(box); }
  const chips=Object.keys(MIX_PRESETS).map(pn=>`<button class="chip" onclick="mixPreset('${pn}')">${t('mix_'+pn)}</button>`).join('');
  box.innerHTML=`<div class="card filter-card" style="margin-top:22px">
    <div class="filter-row"><span class="filter-label">${icon('flask','sm')} ${t('mixlab')}</span><div class="chips-scroll">${chips}</div></div>
    ${mixSliderRow('energy',t('mix_energy'))}
    ${mixSliderRow('dance',t('mix_dance'))}
    ${mixSliderRow('acoustic',t('mix_acoustic'))}
    <div class="filter-row"><button class="btn btn-primary btn-sm" onclick="mixPlayAll()">${icon('play','sm')} ${t('mix_play')}</button><span class="section-sub">${t('mixlab_sub')}</span></div>
  </div>
  <div class="track-list" id="mixlab-list" style="margin-top:14px">${mixListHTML()}</div>`;
  bindArts(box);
}
function mixSet(k,v){
  mixState[k]=+v;
  const el=$('#mix-'+k+'-val'); if(el) el.textContent=v;
  updateMixList();
}
function mixPreset(pn){
  const pr=MIX_PRESETS[pn]; if(!pr) return;
  Object.assign(mixState,pr);
  ['energy','dance','acoustic'].forEach(k=>{ const inp=$('#mix-'+k), val=$('#mix-'+k+'-val'); if(inp) inp.value=mixState[k]; if(val) val.textContent=mixState[k]; });
  updateMixList();
}
function mixPlayAll(){
  const items=mixItems();
  if(!items.length) return;
  state.contexts['venue']=venueArcOrder(items);
  playKey(enc(items[0].key),'venue');
  toast(t('mix_play'));
}
// ---------- Recently played (Jump back in) ----------
function renderHomeRecent(){
  const box=$('#home-recent'); if(!box) return;
  const seen=new Set(), keys=[];
  for(const k of (state.history||[])){ if(seen.has(k)) continue; seen.add(k); if(getByKey(k)) keys.push(k); if(keys.length>=8) break; }
  if(!keys.length){ box.innerHTML=''; return; }
  state.contexts['recent']=keys;
  box.innerHTML=`<div class="section-head"><div><h2>${icon('history','sm')} ${t('recently_played')}</h2></div></div>
  <div class="recent-grid">${keys.slice(0,6).map(k=>{ const g=getByKey(k); const isCur=state.current&&state.current.key===k; return `<button class="recent-card ${isCur?'is-playing':''}" data-trackkey="${esc(k)}" onclick="playKey('${enc(k)}','recent')">${artHTML(k,{t:g.t,c:g.c})}<span class="recent-meta"><b>${esc(g.t.t)}</b><small>${esc(g.t.a)}</small></span><span class="recent-play">${icon(isCur&&state.playing?'pause':'play','sm')}</span></button>`; }).join('')}</div>`;
  bindArts(box);
}
async function tryArchivePlay(key,g){
  try{
    const m=mediaCache[key];
    if(m&&m.full) return;
    if(!g||state.yt||state.srcKind==='yt-audio') return;
    const term=(g.t.a+' '+g.t.t).replace(/\s*(ft\.|feat\.|featuring).*$/i,'');
    const want=normKeyStr(g.t.t+' '+g.t.a);
    const r=await fetch('https://archive.org/advancedsearch.php?q='+encodeURIComponent(term)+'&fl[]=identifier,title,creator&rows=12&output=json');
    const j=await r.json();
    const docs=(j&&j.response&&Array.isArray(j.response.docs))?j.response.docs:[];
    let bestDoc=null,bestSc=-1;
    docs.forEach(dc=>{ const cr=Array.isArray(dc.creator)?dc.creator.join(' '):(dc.creator||''); const sc=matchScoreTitle(want,normKeyStr((dc.title||'')+' '+cr)); if(sc>bestSc){bestSc=sc;bestDoc=dc;} });
    if(!bestDoc||bestSc<0.34||!bestDoc.identifier) return;
    const mr=await fetch('https://archive.org/metadata/'+encodeURIComponent(bestDoc.identifier));
    const mj=await mr.json();
    const files=(mj&&Array.isArray(mj.files))?mj.files:[];
    let bestFile=null,bestFSc=-1;
    files.forEach(f=>{ const nm=String(f.name||''); if(!/\.(mp3|ogg|m4a)$/i.test(nm)) return; const sc=matchScoreTitle(want,normKeyStr(nm.replace(/\.[^.]+$/,''))); if(sc>bestFSc){bestFSc=sc;bestFile=f;} });
    if(!bestFile) return;
    const url='https://archive.org/download/'+bestDoc.identifier+'/'+String(bestFile.name).split('/').map(encodeURIComponent).join('/');
    const mm=mediaCache[key]||{done:true};
    mm.preview=url; mm.full=true; mm.srcLabel='ARCHIVE.ORG';
    mediaCache[key]=mm; persistMedia();
    if(state.view==='chart')renderChart(); else if(state.view==='home')renderLiveHome();
    if(state.current&&state.current.key===key&&!state.yt&&state.srcKind!=='yt-audio'&&state.playing) loadReal(key,true);
  }catch(e){}
}
async function runSourceHealth(){
  const box=$('#src-health'); if(!box) return;
  box.innerHTML='<p class="np-about">'+t('src_testing')+'</p>';
  const targets=[
    ['YouTube search','https://inv.nadeko.net/api/v1/search?q=test&type=video&fields=videoId'],
    ['YouTube direct audio','https://inv.nadeko.net/latest_version?id=dQw4w9WgXcQ&itag=140'],
    ['Audius','https://discoveryprovider.audius.co/v1/tracks/search?query=test&limit=1&app_name=MusicLand'],
    ['Archive.org','https://archive.org/advancedsearch.php?q=test&rows=1&output=json'],
    ['Apple Music charts','https://itunes.apple.com/us/rss/topsongs/limit=1/json'],
    ['Deezer charts','https://api.deezer.com/chart/0/tracks?limit=1'],
    ['Cobalt tunnel','https://api.cobalt.tools/'],
    ['MusicDel (full songs)','https://musicdel.ir/wp-json/wp/v2/search?search=test&per_page=1'],
    ['ValaMusic (full songs)','https://vmusic.ir/api/search?q=test'],
    ['BeMelody','https://behmelody.in/wp-json/wp/v2/posts?per_page=1'],
    ['Musicfa (full songs)','https://musics-fa.com/wp-json/wp/v2/posts?per_page=1'],
    ['UpMusic (full songs)','https://upmusics.com/wp-json/wp/v2/posts?per_page=1']
  ];
  const rows=[];
  for(const pair of targets){
    const name=pair[0], url=pair[1], t0=Date.now();
    let ok=false;
    try{
      if(url.indexOf('musicdel.ir')>-1||url.indexOf('vmusic.ir')>-1||url.indexOf('behmelody.in')>-1||url.indexOf('musics-fa')>-1||url.indexOf('upmusics')>-1){ await srcFetchJSON(url,5000); ok=true; }
      else{
        const ctrl=(typeof AbortController!=='undefined')?new AbortController():null;
        const to=ctrl?setTimeout(()=>{ try{ctrl.abort();}catch(e){} },5000):null;
        const r=await fetch(url,ctrl?{signal:ctrl.signal}:undefined);
        ok=!!(r&&r.ok);
        if(to)clearTimeout(to);
        try{ if(r&&r.body&&r.body.cancel) r.body.cancel(); }catch(e){}
      }
    }catch(e){ ok=false; }
    rows.push('<div class="src-row"><span>'+(ok?'✅':'⛔')+' '+esc(name)+'</span><span class="muted">'+(Date.now()-t0)+'ms</span></div>');
  }
  box.innerHTML=rows.join('');
}
async function tryAudiusPlay(key,g){
  try{
    const m=mediaCache[key];
    if(m&&m.full&&m.preview){ upgradeToFullIfCurrent(key); return; }
    if(!g) return;
    const term=(g.t.a+' '+g.t.t).replace(/\s*(ft\.|feat\.|featuring).*$/i,'');
    const want=normKeyStr(g.t.t+' '+g.t.a);
    const r=await fetch('https://discoveryprovider.audius.co/v1/tracks/search?query='+encodeURIComponent(term)+'&limit=10&app_name=MusicLand');
    const j=await r.json(); const res=(j&&Array.isArray(j.data))?j.data:[];
    let best=null,bestSc=-1;
    res.forEach(it=>{ if((it.duration||0)<60) return; const sc=matchScoreTitle(want,normKeyStr((it.title||'')+' '+((it.user&&it.user.name)||''))); if(sc>bestSc){bestSc=sc;best=it;} });
    if(!best||bestSc<0.34||!best.id) return;
    const url='https://discoveryprovider.audius.co/v1/tracks/'+best.id+'/stream?app_name=MusicLand';
    const mm=mediaCache[key]||{done:true};
    mm.preview=url; mm.full=true; mm.srcLabel='AUDIUS';
    if(!mm.art&&best.artwork&&best.artwork['150x150']) mm.art=best.artwork['150x150'];
    mediaCache[key]=mm; persistMedia(); applyArt(key);
    if(state.view==='chart')renderChart(); else if(state.view==='home')renderLiveHome();
    upgradeToFullIfCurrent(key);
  }catch(e){}
}
// ---------- MusicDel full-MP3 hunter + import (musicdel.ir WordPress REST) ----------
let siteSourcesOn=false;
try{ siteSourcesOn=localStorage.getItem('ml_site_sources')==='1'; }catch(e){}
function toggleSiteSources(on){
  siteSourcesOn=!!on;
  try{ localStorage.setItem('ml_site_sources',on?'1':'0'); }catch(e){}
  const card=document.getElementById('ss-card'); if(card) card.style.display=on?'':'none';
  try{ document.querySelectorAll('#site-sources-toggle,#site-sources-toggle-side').forEach(function(el){ el.checked=siteSourcesOn; }); }catch(e){}
  toast(t(on?'srcs_on':'srcs_off'));
}
try{ document.querySelectorAll('#site-sources-toggle,#site-sources-toggle-side').forEach(function(el){ el.checked=siteSourcesOn; }); }catch(e){}
const MD_BASE='https://musicdel.ir';
function mdParseDur(str){ const pp=String(str||'').split(':').map(Number); return pp.length===2&&!isNaN(pp[0])?(pp[0]*60+(pp[1]||0)):0; }
function mdItemFromPost(post){
  if(!post||!post.acf) return null;
  const acf=post.acf;
  const mp3=acf.music320||acf.music128||acf.music64||'';
  if(!mp3) return null;
  let cover='';
  try{ const emb=post._embedded&&post._embedded['wp:featuredmedia']; if(emb&&emb[0]&&emb[0].source_url) cover=emb[0].source_url; }catch(e){}
  const durStr=acf.sduration||'';
  return { id:post.id, keyPart:post.id, keyPrefix:'live:md:', mp3:mp3, t:acf.musicname||acf.songen||'', a:acf.artistname||acf.artisten||'', tenor:acf.songen||'', aen:acf.artisten||'', durStr:durStr, durSec:mdParseDur(durStr), cover:cover, page:post.link||'', label:'MUSICDEL', srcTitle:'MusicDel' };
}
async function mdFetchPost(id){
  try{ return await srcFetchJSON(MD_BASE+'/wp-json/wp/v2/posts/'+id+'?_embed=1&_fields=acf,featured_media,_embedded,link,id',7000); }catch(e){ return null; }
}
async function musicDelSearch(q,limit){
  const j=await srcFetchJSON(MD_BASE+'/wp-json/wp/v2/search?search='+encodeURIComponent(q)+'&per_page='+(limit||10),8000);
  const hits=(Array.isArray(j)?j:[]).filter(x=>x&&x.type==='post'&&x.url&&x.url.indexOf('single-tracks')>-1).slice(0,8);
  const posts=await Promise.all(hits.map(h=>mdFetchPost(h.id)));
  const out=[];
  posts.forEach(pp=>{ const it=mdItemFromPost(pp); if(it) out.push(it); });
  return out;
}
async function musicDelLatest(limit){
  const j=await srcFetchJSON(MD_BASE+'/wp-json/wp/v2/posts?per_page='+(limit||12)+'&orderby=date&order=desc&_embed=1&_fields=acf,featured_media,_embedded,link,id',8000);
  const out=[];
  (Array.isArray(j)?j:[]).forEach(pp=>{ const it=mdItemFromPost(pp); if(it) out.push(it); });
  return out;
}
let jsonpSeq=0;
function srcFetchJSONP(url,timeoutMs){
  return new Promise((resolve,reject)=>{
    const cb='__mlJsonp'+(++jsonpSeq);
    let done=false;
    const cleanup=()=>{ try{ delete window[cb]; }catch(e){} try{ const sc=document.getElementById(cb); if(sc&&sc.parentNode) sc.parentNode.removeChild(sc); }catch(e){} };
    const to=setTimeout(()=>{ if(!done){ done=true; cleanup(); reject(new Error('jsonp-timeout')); } },timeoutMs||8000);
    window[cb]=function(data){ if(done) return; done=true; clearTimeout(to); cleanup(); resolve(data); };
    try{
      const sc=document.createElement('script');
      sc.id=cb; sc.src=url+(url.indexOf('?')>-1?'&':'?')+'_jsonp='+cb;
      sc.onerror=function(){ if(!done){ done=true; clearTimeout(to); cleanup(); reject(new Error('jsonp-error')); } };
      (document.head||document.documentElement).appendChild(sc);
    }catch(e){ clearTimeout(to); reject(e); }
  });
}
async function srcFetchJSON(url,timeoutMs){
  const to=timeoutMs||8000;
  try{ return await fetchJSON(url,to); }catch(e1){
    if(url.indexOf('/wp-json/')>-1){
      try{ return await srcFetchJSONP(url,to); }catch(e2){}
    }
    try{ return await fetchJSON('/api/src-proxy?u='+encodeURIComponent(url),to); }catch(e3){
      return await fetchJSON('https://api.allorigins.win/raw?url='+encodeURIComponent(url),to);
    }
  }
}
function vmItemFromTrack(tr){
  if(!tr) return null;
  const mp3=tr.quality320kUrl||tr.quality128kUrl||tr.qualityFlac16Url||tr.qualityFlac24Url||'';
  if(!mp3) return null;
  let comp='';
  try{ if(tr.composers&&tr.composers[0]&&tr.composers[0].composer) comp=tr.composers[0].composer.name||''; }catch(e){}
  return { id:tr.slug||tr.id, keyPart:tr.slug||String(tr.id), keyPrefix:'live:vm:', mp3:mp3,
    t:tr.musicName||tr.title||'', a:tr.artist||comp||'', tenor:'', aen:'',
    durStr:tr.duration?fmtTime(tr.duration):'', durSec:tr.duration||0, cover:tr.coverUrl||'',
    label:'VALAMUSIC', srcTitle:'ValaMusic' };
}
async function vmusicSearch(q){
  const j=await srcFetchJSON('https://vmusic.ir/api/search?q='+encodeURIComponent(q),8000);
  const data=(j&&j.tracks&&Array.isArray(j.tracks.data))?j.tracks.data:[];
  const out=[];
  data.forEach(tr=>{ const it=vmItemFromTrack(tr); if(it) out.push(it); });
  return out;
}
function wpItemFromPost(post,label,srcTitle,keyPrefix){
  if(!post||!post.id) return null;
  let mp3='';
  try{
    const acf=post.acf||{};
    const cands=[acf.music320,acf.music128,acf.music64].filter(Boolean);
    if(cands.length) mp3=cands[0];
    else{
      const blob=JSON.stringify(post.content||{})+' '+JSON.stringify(acf);
      const ms=blob.match(/https?:\\?\/\\?\/[^\s"'\\]+?\.mp3/gi)||[];
      const clean=ms.map(x=>x.replace(/\\\//g,'/'));
      mp3=clean.find(x=>/320/.test(x))||clean[0]||'';
    }
  }catch(e){}
  if(!mp3) return null;
  const acf=post.acf||{};
  let title=String(acf.musicname||acf.songen||'').trim();
  let artist=String(acf.artistname||acf.artisten||'').trim();
  let tenor=String(acf.songen||'').trim(), aen=String(acf.artisten||'').trim();
  if(!title||!artist){
    let raw=String((post.title&&post.title.rendered)||'').replace(/<[^>]+>/g,'').trim();
    raw=raw.replace(/^دانلود\s+(آهنگ|اهنگ|موزیک)?\s*(جدید|قدیمی|ترند)?\s*/,'').trim();
    if(!artist){ const mm=raw.match(/^(.*?)\s+از\s+(.+)$/); if(mm){ artist=mm[2].trim(); if(!title) title=mm[1].trim(); } }
    if(!title) title=raw;
  }
  let durSec=0, durStr='';
  try{
    const txt=String((post.content&&post.content.rendered)||'').replace(/<[^>]+>/g,' ');
    const dm=txt.match(/مدت زمان\s*:\s*(\d{1,2}:\d{2})/);
    if(dm){ durStr=dm[1]; durSec=mdParseDur(durStr); }
    if(!tenor||!aen){ const bm=txt.match(/BY\s*:\s*([^|<]+?)\s*\|\s*([^\n]+)/i); if(bm){ if(!aen) aen=bm[1].trim(); if(!tenor) tenor=bm[2].trim(); } }
  }catch(e){}
  if(acf.sduration){ durStr=String(acf.sduration); durSec=mdParseDur(durStr); }
  let cover='';
  try{ const emb=post._embedded&&post._embedded['wp:featuredmedia']; if(emb&&emb[0]&&emb[0].source_url) cover=emb[0].source_url; }catch(e){}
  return { id:post.id, keyPart:String(post.id), keyPrefix:keyPrefix, mp3:mp3, t:title, a:artist, tenor:tenor, aen:aen, durStr:durStr, durSec:durSec, cover:cover, label:label, srcTitle:srcTitle };
}
async function wpRawPosts(base,q){
  const fields='id,link,title,acf,content,_embedded,featured_media';
  try{
    const j=await srcFetchJSON(base+'/wp-json/wp/v2/posts?search='+encodeURIComponent(q)+'&per_page=8&_embed=1&_fields='+fields,9000);
    if(Array.isArray(j)&&j.length) return j;
  }catch(e){}
  const j2=await srcFetchJSON(base+'/wp-json/wp/v2/search?search='+encodeURIComponent(q)+'&per_page=8',9000);
  const hits=(Array.isArray(j2)?j2:[]).filter(x=>x&&x.id&&x.type);
  const fetched=await Promise.all(hits.map(h=>{
    const subtype=h.subtype||'posts';
    return srcFetchJSON(base+'/wp-json/wp/v2/'+subtype+'/'+h.id+'?_embed=1&_fields='+fields,9000).catch(()=>null);
  }));
  return fetched.filter(Boolean);
}
async function behSearch(q){
  const posts=await wpRawPosts('https://behmelody.in',q);
  const out=[];
  posts.forEach(pp=>{ const it=wpItemFromPost(pp,'BEHMELODY','BeMelody','live:bm:'); if(it) out.push(it); });
  return out;
}
async function musicfaSearch(q){
  const posts=await wpRawPosts('https://musics-fa.com',q);
  const out=[];
  posts.forEach(pp=>{ const it=wpItemFromPost(pp,'MUSICFA','Musicfa','live:mf:'); if(it) out.push(it); });
  return out;
}
async function upmusicsSearch(q){
  const posts=await wpRawPosts('https://upmusics.com',q);
  const out=[];
  posts.forEach(pp=>{ const it=wpItemFromPost(pp,'UPMUSIC','UpMusic','live:up:'); if(it) out.push(it); });
  return out;
}
async function jamendoSearch(q,limit){
  const j=await fetchJSON('/api/jamendo/search?q='+encodeURIComponent(q)+'&limit='+(limit||10)+'&offset=0',9000);
  const res=(j&&Array.isArray(j.results))?j.results:[];
  const out=[];
  res.forEach(t=>{
    if(!t.streamUrl) return;
    const num=String(t.id||'').replace('jamendo:','');
    out.push({ id:num, keyPart:num, keyPrefix:'live:jam:', mp3:t.streamUrl,
      t:t.title||'', a:t.artist||'', tenor:'', aen:'', durStr:t.duration?fmtTime(t.duration):'', durSec:t.duration||0, cover:t.cover||'',
      label:'JAMENDO', srcTitle:'Jamendo', license:t.license||'', downloadUrl:t.downloadUrl||'' });
  });
  return out;
}
function mdRegister(item){
  const key=(item.keyPrefix||'live:md:')+(item.keyPart!=null?item.keyPart:item.id);
  const tr={t:item.t,a:item.a,al:'',y:'',d:item.durStr||fmtTime(item.durSec||180),p:'',s:{sp:90,ap:90,sc:90,bc:90},story:'',_live:true,_src:item.srcTitle||'MusicDel',_cover:item.cover||'',_preview:item.mp3,_dur:item.durSec||180,_license:item.license||'',_rank:0};
  registerLive(key,tr);
  mediaCache[key]={done:true,art:item.cover||null,preview:item.mp3,full:item.label==='JAMENDO'?true:!(item.durSec&&item.durSec<45),srcLabel:item.label||'MUSICDEL'};
  return key;
}
async function trySiteHunter(key,g,searchFn,label){
  if(key.indexOf('live:jam:')===0) return; // licensed Jamendo streams never enter full-source hunting
  try{
    const m=mediaCache[key];
    if(m&&m.full&&m.preview){ upgradeToFullIfCurrent(key); return; }
    if(!g) return;
    const wantT=normKeyStr(g.t.t), wantA=normKeyStr(g.t.a);
    const queries=[(g.t.a+' '+g.t.t).trim(), g.t.t];
    let best=null,bestSc=-1;
    for(const q of queries){
      if(!q) continue;
      let items=[]; try{ items=await searchFn(q); }catch(e){ items=[]; }
      for(const it of items){
        if(it.durSec&&it.durSec<45) continue;
        const scT=Math.max(matchScoreTitle(wantT,normKeyStr(it.t)), it.tenor?matchScoreTitle(wantT,normKeyStr(it.tenor)):0);
        const scA=Math.max(matchScoreTitle(wantA,normKeyStr(it.a)), it.aen?matchScoreTitle(wantA,normKeyStr(it.aen)):0);
        const sc=0.65*scT+0.35*scA;
        if(sc>bestSc){ bestSc=sc; best=it; }
      }
      if(best&&bestSc>=0.5) break;
    }
    if(!best||bestSc<0.5||!best.mp3) return;
    const mm=mediaCache[key]||{done:true};
    mm.preview=best.mp3; mm.full=true; mm.srcLabel=label;
    if(!mm.art&&best.cover) mm.art=best.cover;
    mediaCache[key]=mm; persistMedia(); applyArt(key);
    if(state.view==='chart')renderChart(); else if(state.view==='home')renderLiveHome();
    upgradeToFullIfCurrent(key);
  }catch(e){}
}
function tryMusicDelPlay(key,g){ if(!siteSourcesOn) return Promise.resolve(); return trySiteHunter(key,g,function(q){ return musicDelSearch(q,8); },'MUSICDEL'); }
function tryValaPlay(key,g){ if(!siteSourcesOn) return Promise.resolve(); return trySiteHunter(key,g,function(q){ return vmusicSearch(q); },'VALAMUSIC'); }
function tryBehPlay(key,g){ if(!siteSourcesOn) return Promise.resolve(); return trySiteHunter(key,g,function(q){ return behSearch(q); },'BEHMELODY'); }
function tryMusicfaPlay(key,g){ if(!siteSourcesOn) return Promise.resolve(); return trySiteHunter(key,g,function(q){ return musicfaSearch(q); },'MUSICFA'); }
function tryUpPlay(key,g){ if(!siteSourcesOn) return Promise.resolve(); return trySiteHunter(key,g,function(q){ return upmusicsSearch(q); },'UPMUSIC'); }
// Auto-attach: pre-resolve full sources from the download sites for top
// chart songs and the next songs in the queue, so their full MP3 is
// already in the app (mediaCache) before the user taps them.
const siteWarmInflight=new Set();
async function warmOneSite(key){
  if(!key||siteWarmInflight.has(key)) return;
  if(key.indexOf('live:jam:')===0) return;
  if(state.current&&state.current.key===key) return; // current song: playKey hunters own it
  const m=mediaCache[key];
  if(m&&m.full&&m.preview) return;
  const g=getByKey(key); if(!g) return;
  siteWarmInflight.add(key);
  try{
    await tryMusicDelPlay(key,g);
    const m2=mediaCache[key];
    if(!(m2&&m2.full&&m2.preview)) await tryValaPlay(key,g);
    const m3=mediaCache[key];
    if(!(m3&&m3.full&&m3.preview)) await tryBehPlay(key,g);
    const m4=mediaCache[key];
    if(!(m4&&m4.full&&m4.preview)) await tryMusicfaPlay(key,g);
    const m5=mediaCache[key];
    if(!(m5&&m5.full&&m5.preview)) await tryUpPlay(key,g);
  }catch(e){}
  siteWarmInflight.delete(key);
}
function warmSiteSources(keys,n){
  try{
    if(typeof navigator!=='undefined'&&navigator.onLine===false) return;
    const list=(keys||[]).filter(Boolean).slice(0,n||8);
    let idx=0;
    const runNext=async()=>{
      while(idx<list.length){
        const k=list[idx++];
        await warmOneSite(k);
      }
    };
    Promise.all([runNext(),runNext()]).catch(()=>{});
  }catch(e){}
}
function renderMusicDelItems(items,box){
  if(!box) return;
  if(!items.length){ box.innerHTML='<div class="empty">'+t('md_none')+'</div>'; return; }
  const keys=items.map(it=>mdRegister(it));
  persistLive();
  state.contexts['musicdel']=keys;
  box.innerHTML='<div class="track-list">'+keys.map(k=>liveRow({key:k,tr:liveRegistry[k],rank:''},{ctx:'musicdel'})).join('')+'</div>';
  bindArts(box);
}
async function runMusicDelSearch(){
  const inp=$('#md-query'); const box=$('#md-results'); if(!box) return;
  const q=inp?inp.value.trim():'';
  box.innerHTML='<div class="empty">'+t('md_searching')+'</div>';
  try{
    let items=[];
    if(q){
      const reqs=[jamendoSearch(q,12).catch(()=>[])];
      if(siteSourcesOn){ reqs.push(musicDelSearch(q,12).catch(()=>[]), vmusicSearch(q).catch(()=>[]), behSearch(q).catch(()=>[]), musicfaSearch(q).catch(()=>[]), upmusicsSearch(q).catch(()=>[])); }
      const settled=await Promise.all(reqs);
      settled.forEach(arr=>{ items=items.concat(arr||[]); });
    } else if(siteSourcesOn) {
      items=await musicDelLatest(12);
    } else {
      box.innerHTML='<div class="empty">'+t('jam_need_q')+'</div>'; return;
    }
    renderMusicDelItems(items,box);
  }catch(e){ box.innerHTML='<div class="empty">'+t('md_none')+'</div>'; }
}
async function loadMusicDelLatest(){
  const box=$('#md-results'); if(!box) return;
  if(!siteSourcesOn){ box.innerHTML='<div class="empty">'+t('jam_need_q')+'</div>'; return; }
  box.innerHTML='<div class="empty">'+t('md_searching')+'</div>';
  try{ renderMusicDelItems(await musicDelLatest(12),box); }catch(e){ box.innerHTML='<div class="empty">'+t('md_none')+'</div>'; }
}
function renderNP(){
  const body=$('#np-body'); if(!body) return;
  if(!state.current){ body.innerHTML=`<p class="np-empty">${t('np_empty')}</p>`; return; }
  const {t:tr,country:c}=state.current;
  const key=state.current.key;
  const hue=hashHue(tr.t);
  const nextKeys=[];
  if(state.queue.length){ for(let i=1;i<state.queue.length;i++){ const k=state.queue[(state.idx+i)%state.queue.length]; if(k) nextKeys.push(k); if(nextKeys.length>=12) break; } }
  const lines=tr._live?liveAboutText(tr):(state.lang==='fa'?tr.story:`“${tr.t}” by ${tr.a} — from the album “${tr.al}” (${tr.y}). Streamed ${tr.p} times, it is one of the defining tracks of ${c.en}.`);
  const artUrl=(mediaCache[key]&&mediaCache[key].art)||tr._cover||'';
  body.innerHTML=`
    <div class="np-bg" style="background:radial-gradient(640px 420px at 50% -60px,hsl(${hue} 78% 48% / .5),transparent 70%)${artUrl?',url("'+artUrl+'")':''};background-size:cover;background-position:center top"></div>
    <div class="np-artwrap" style="--np-h:${hue}">${artHTML(key,{t:tr,c})}<div class="np-eq"><i></i><i></i><i></i><i></i><i></i></div></div>
    <div class="np-title">${esc(tr.t)}</div>
    <div class="np-artist">${esc(tr.a)}</div>
    ${c.id==='live'?`<span class="np-country">${icon('trend','xs')} ${esc(tr._src||'Live')} • #${tr._rank||'-'}</span>`:`<button class="np-country" onclick="openCountry('${c.id}')">${c.flag} ${esc(cName(c))} • ★ ${mlScore(tr.s)}</button>`}
    <div class="np-actions" style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap">
      <button class="btn btn-ghost btn-sm" onclick="toggleFavKey('${enc(key)}')">${icon('heart','sm')}${state.favorites.includes(key)?t('liked_songs'):t('tab_liked')}</button>
      <button class="btn btn-ghost btn-sm" onclick="addToPlaylistFlow('${enc(key)}')">${icon('plus','sm')}</button>
      <button class="btn btn-ghost btn-sm" onclick="showStory('${enc(key)}')">${icon('book','sm')}</button>
      <button class="btn btn-ghost btn-sm" onclick="cycleSleepTimer()">${icon('moon','sm')}${state.sleepMins?tf('sleep_on',{n:state.sleepMins}):t('sleep_timer')}</button>
      <button class="btn btn-ghost btn-sm" onclick="shareCard()">${icon('share','sm')}${t('share_card')}</button>
      <button class="btn btn-ghost btn-sm ${state.downloads&&state.downloads[key]?'btn-grad':''}" onclick="downloadToggle('${enc(key)}')">${icon('download','sm')}${state.downloads&&state.downloads[key]?t('downloaded'):t('download')}</button>
      <button class="btn btn-ghost btn-sm ${autoplayOn?'btn-grad':''}" onclick="toggleAutoplay()">${icon('radio','sm')}${t('autoplay')}</button>
    </div>
    <div class="np-sec"><h4>${t('about')}</h4><p class="np-about">${esc(lines)}</p></div>
    <div id="np-lyrics"></div>
${c.id==='live'?'':`    <div class="np-sec"><h4>${t('dna_title')} — ${esc(cName(c))}</h4>
      ${DNA_KEYS.map(k=>`<div class="dna-row" style="margin-bottom:8px"><label style="width:96px;font-size:12px">${dnaLabel(k)}</label><div class="bar"><i style="width:${c.dna[k]}%"></i></div><b style="width:28px;font-size:12px">${c.dna[k]}</b></div>`).join('')}
    </div>`}
    <div class="np-sec"><h4>${t('up_next')}</h4>
      <div style="display:flex;flex-direction:column;gap:2px">
      ${nextKeys.length?nextKeys.map((k,i)=>{
        const g=getByKey(k); if(!g) return '';
        return `<button class="np-queue-item" onclick="playQueueOffset(${i+1})">${artHTML(k,{t:g.t,c:g.c})}<span style="flex:1;min-width:0"><b>${esc(g.t.t)}</b><span>${esc(g.t.a)}</span></span><span class="ml-badge" style="font-size:10.5px;padding:4px 8px">${mlScore(g.t.s)}</span></button>`;
      }).join(''):`<p class="np-about">${t('np_empty')}</p>`}
      </div>
    </div>`;
  bindArts(body);
  fetchLyrics(key);
}
function playQueueOffset(off){
  if(!state.queue.length) return;
  const ni=(state.idx+off)%state.queue.length;
  state.idx=ni;
  playKey(enc(state.queue[ni]),null,{fromQueue:true,force:true});
}

// ---------- FAVORITES / STORY ----------
function toggleFavKey(encodedKey){
  const key=dec(encodedKey); const g=getByKey(key); if(!g) return;
  if(state.favorites.includes(key)){ state.favorites=state.favorites.filter(k=>k!==key); toast(t('toast_fav_rm')); }
  else { state.favorites.push(key); addXP(15); toast(t('toast_fav_add')); }
  save(); renderPassport();
  $$(`[data-favkey="${selEsc(key)}"]`).forEach(b=>{
    b.classList.toggle('liked', state.favorites.includes(key));
  });
  if(state.current && state.current.key===key){ const like=$('#p-like'); if(like) like.classList.toggle('liked', state.favorites.includes(key)); }
  if(state.view==='library') renderLibrary();
  if($('#app').classList.contains('np-open')) renderNP();
}
function showStory(encodedKey){
  const g=getByKey(dec(encodedKey)); if(!g) return;
  const {t:tr,c}=g;
  $('#story-title').textContent=(state.lang==='fa'?'📖 داستان «':'📖 The story of “')+tr.t+'”';
  const lines=tr._live?liveAboutText(tr):(state.lang==='fa'?tr.story:`“${tr.t}” by ${tr.a} — from the album “${tr.al}” (${tr.y}). Streamed ${tr.p} times, it is one of the defining tracks of ${c.en}.`);
  $('#story-body').innerHTML=`<p><b>${esc(tr.a)}</b> • ${esc(tr.al)} • ${tr.y} • ${c.flag} ${esc(cName(c))}</p><p style="margin-top:10px">${esc(lines)}</p>
  <p style="margin-top:12px">${tr._live?liveStatsText(tr):tf('story_stats',{p:tr.p,s:mlScore(tr.s)})}</p>
  <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap">${platformBar('Spotify',tr.s.sp,'#1db954')}${platformBar('Apple',tr.s.ap,'#fa2d48')}${platformBar('SoundCloud',tr.s.sc,'#ff7700')}${platformBar('Bandcamp',tr.s.bc,'#629aa9')}</div>`;
  $('#story-modal').classList.add('open');
}
function closeModal(id){ const m=$('#'+id); if(m) m.classList.remove('open'); }
$$('.modal-back').forEach(m=> m.addEventListener('click', e=>{ if(e.target===m) m.classList.remove('open'); }));

// ---------- ROULETTE ----------
function openRoulette(){
  $('#roulette-modal').classList.add('open');
  const flagEl=$('#roulette-flag'), nameEl=$('#roulette-name'), goBtn=$('#roulette-go');
  flagEl.classList.add('spin'); goBtn.style.display='none';
  let n=0;
  const iv=setInterval(()=>{
    const c=COUNTRIES[Math.floor(Math.random()*COUNTRIES.length)];
    flagEl.textContent=c.flag; nameEl.textContent=cName(c);
    if(++n>14){
      clearInterval(iv); flagEl.classList.remove('spin');
      const fin=COUNTRIES[Math.floor(Math.random()*COUNTRIES.length)];
      flagEl.textContent=fin.flag; nameEl.textContent=cName(fin)+' — '+fin.tracks[0].t;
      goBtn.onclick=()=>{ closeModal('roulette-modal'); openCountry(fin.id); };
      goBtn.style.display='inline-flex';
      toast(tf('toast_roulette',{c:cName(fin)}));
    }
  },90);
}

// ---------- SEARCH ----------
function doSearch(qv){
  const q=(qv||'').trim().toLowerCase(); const box=$('#search-results'); if(!box) return;
  const tk=++searchToken;
  clearTimeout(searchDebT);
  if(!q){ box.classList.remove('open'); return; }
  searchDebT=setTimeout(()=>liveSearchDropdown(String(qv||'').trim(),tk),450);
  const cs=COUNTRIES.filter(c=> c.fa.includes(q)||c.en.toLowerCase().includes(q)).slice(0,4);
  const ts=allTracks().filter(x=> x.t.toLowerCase().includes(q)||x.a.toLowerCase().includes(q)).slice(0,5);
  const as=allArtists().filter(a=> a.n.toLowerCase().includes(q)).slice(0,4);
  let html='';
  cs.forEach(c=> html+=`<div class="sr-item" onclick="openCountry('${c.id}');document.getElementById('search-results').classList.remove('open')"><span style="font-size:24px">${c.flag}</span><div><b>${esc(cName(c))}</b><small>${state.lang==='fa'?'کشور':'Country'} • ${c.en}</small></div></div>`);
  ts.forEach(x=>{ const key=keyOf(x.country.id,x.t); html+=`<div class="sr-item" onclick="playByTitle('${x.country.id}','${enc(x.t)}');document.getElementById('search-results').classList.remove('open')">${artHTML(key,{t:x,c:x.country})}<div><b>${esc(x.t)}</b><small>${esc(x.a)} • ${esc(cName(x.country))}</small></div></div>`; });
  as.forEach(a=> html+=`<div class="sr-item" onclick="openCountry('${a.country.id}');document.getElementById('search-results').classList.remove('open')">${avatarHTML(a.n)}<div><b>${esc(a.n)}</b><small>${state.lang==='fa'?'هنرمند':'Artist'} • ${esc(cName(a.country))}</small></div></div>`);
  box.innerHTML=html||`<div class="sr-item">${t('search_none')}</div>`;
  box.classList.add('open'); bindArts(box);
}
$('#global-search').addEventListener('input', e=> doSearch(e.target.value));
$('#global-search').addEventListener('keydown', e=>{ if(e.key==='Enter') submitSearch(); });
document.addEventListener('click', e=>{ if(!e.target.closest('.search-wrap')) { const b=$('#search-results'); if(b) b.classList.remove('open'); } });

// ---------- LIVE CHARTS (real-time: Deezer + Apple Music) ----------
const LIVE_PERIODS=['day','week','month'];
const LIVE_TTL=15*60*1000;
const LIVE_PROXY={id:'live',fa:'زنده',en:'Live Charts',flag:'🌐',capital:'',genres:[],vibe:'',desc:'',dna:{energy:0,dance:0,acoustic:0,electronic:0,traditional:0,modern:0},phrase:{t:'',m:''},tracks:[],artists:[],concerts:[]};
const STORE_MAP={usa:'us',uk:'gb',france:'fr',germany:'de',spain:'es',italy:'it',japan:'jp',korea:'kr',brazil:'br',argentina:'ar',mexico:'mx',india:'in',turkey:'tr',sweden:'se',netherlands:'nl',canada:'ca',australia:'au',nigeria:'ng',jamaica:'jm',greece:'gr',egypt:'eg',lebanon:'lb',pakistan:'pk',indonesia:'id',thailand:'th',portugal:'pt',norway:'no'};
let liveRegistry=load('ml_live_reg',{});
let liveData={day:null,week:null,month:null};
try{ const _ld=JSON.parse(localStorage.getItem('ml_live_data2')||'null'); if(_ld){ LIVE_PERIODS.forEach(p=>{ if(_ld[p]&&Array.isArray(_ld[p].items)) liveData[p]=_ld[p]; }); } }catch(e){}
let liveLoading=false, liveFetchOk=false, liveLastTry=0;
const countryLiveCache={};
Object.keys(liveRegistry).forEach(k=>{ const tr=liveRegistry[k]; if(tr&&!mediaCache[k]) mediaCache[k]={done:true,art:tr._cover||null,preview:tr._preview||null}; });
registerCustoms();
const DZ_GENRE_NAMES={132:'Pop',116:'Hip-Hop/Rap',106:'Electronic',152:'Rock',85:'Alternative',144:'R&B/Soul',165:'R&B/Soul',197:'Latin',129:'Country'};
function liveScores(rank){ const v=Math.max(55,Math.round(99-(rank-1)*0.9)); return {sp:v,ap:v,sc:v,bc:v}; }
function normKeyStr(s){ return String(s||'').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9\u0600-\u06FF\u0900-\u097F]+/g,' ').replace(/\s+/g,' ').trim().split(' feat')[0].split(' ft ')[0].split(' featuring')[0].trim(); }
function registerLive(key,tr){ tr._key=key; liveRegistry[key]=tr; mediaCache[key]={done:true,art:tr._cover||null,preview:tr._preview||null}; }
function persistLive(){
  try{
    const ks=Object.keys(liveRegistry);
    if(ks.length>500) ks.slice(0,ks.length-500).forEach(k=>delete liveRegistry[k]);
    localStorage.setItem('ml_live_reg',JSON.stringify(liveRegistry));
    localStorage.setItem('ml_live_data2',JSON.stringify(liveData));
  }catch(e){}
}
async function fetchJSON(url,timeoutMs){
  if(typeof fetch!=='function') throw new Error('no-fetch');
  let ctrl=null,to=null;
  if(typeof AbortController!=='undefined'){ ctrl=new AbortController(); to=setTimeout(()=>{ try{ ctrl.abort(); }catch(e){} },timeoutMs||9000); }
  try{
    const r=await fetch(url,ctrl?{signal:ctrl.signal}:undefined);
    if(!r.ok) throw new Error('http'+r.status);
    return await r.json();
  }finally{ if(to) clearTimeout(to); }
}
function dzTrack(it,rank,gid){
  const key='live:dz:'+it.id;
  const cover=(it.album&&(it.album.cover_big||it.album.cover_xl||it.album.cover_medium||it.album.cover))||'';
  const tr={t:it.title||'',a:(it.artist&&it.artist.name)||'',al:(it.album&&it.album.title)||'',y:'',d:fmtTime(it.duration||0),p:'',s:liveScores(rank),story:'',_live:true,_src:'Deezer',_cover:cover,_preview:it.preview||'',_dur:it.duration||0,_year:'',_rank:rank,_genre:(gid&&DZ_GENRE_NAMES[gid])||''};
  registerLive(key,tr);
  return {key:key,tr:tr,rank:rank};
}
async function fetchDeezerChart(index,limit,offset){
  const j=await fetchJSON('https://api.deezer.com/chart/'+index+'/tracks?limit='+limit+'&index='+(offset||0),5000);
  return ((j&&j.data)||[]).map((it,i)=>dzTrack(it,(offset||0)+i+1,index));
}
function itTrack(e,i){
  const title=(e['im:name']&&e['im:name'].label)||'';
  const artist=(e['im:artist']&&e['im:artist'].label)||'';
  const album=(e['im:collection']&&e['im:collection'].label)||'';
  const imgs=e['im:image']||[];
  const img=(imgs.length&&imgs[imgs.length-1].label)||'';
  const cover=String(img).replace('170x170bb','300x300bb').replace('100x100bb','300x300bb');
  let preview='';
  const links=e.link||[];
  for(let li=0;li<links.length;li++){ const l=links[li]; if(l.attributes&&l.attributes.rel==='enclosure'){ preview=l.attributes.href; break; } }
  const y=String((e['im:releaseDate']&&e['im:releaseDate'].label)||'').slice(0,4);
  const id=(e.id&&e.id.attributes&&e.id.attributes['im:id'])||('slot'+i);
  const key='live:it:'+id;
  const tr={t:title,a:artist,al:album,y:y,d:'0:30',p:'',s:liveScores(i+1),story:'',_live:true,_src:'Apple Music',_cover:cover,_preview:preview,_dur:30,_year:y,_rank:i+1,_genre:((e['im:genre']&&e['im:genre'].label)||'')};
  registerLive(key,tr);
  return {key:key,tr:tr,rank:i+1};
}
async function fetchItunesTop(code,limit){
  const j=await fetchJSON('https://itunes.apple.com/'+code+'/rss/topsongs/limit='+limit+'/json',8000);
  const entries=(j&&j.feed&&j.feed.entry)||[];
  return entries.map((e,i)=>itTrack(e,i));
}
function blendCharts(lists,limit){
  const map=new Map();
  lists.forEach(part=>{
    (part.tracks||[]).forEach(item=>{
      const mk=normKeyStr(item.tr.t+' '+item.tr.a); if(!mk) return;
      const add=(part.weight||1)/(60+item.rank);
      const cur=map.get(mk);
      if(!cur){ map.set(mk,{key:item.key,tr:item.tr,score:add}); }
      else{
        cur.score+=add;
        if((!cur.tr._preview&&item.tr._preview)||(!cur.tr._cover&&item.tr._cover)){ cur.tr=item.tr; cur.key=item.key; }
      }
    });
  });
  const arr=[...map.values()].sort((a,b)=>b.score-a.score).slice(0,limit||50);
  arr.forEach((x,i)=>{ x.rank=i+1; x.tr._rank=i+1; x.tr.s=liveScores(i+1); });
  return arr;
}
function periodRankMap(items){ const m={}; (items||[]).forEach(it=>{ m[normKeyStr(it.tr.t+' '+it.tr.a)]=it.rank; }); return m; }
let prevRanks=load('ml_prev_ranks',{});
function computeTrends(saveSnap){
  LIVE_PERIODS.forEach(p=>{
    const d=liveData[p]; if(!d||!d.items) return;
    const ref=prevRanks[p]||{};
    d.items.forEach(it=>{
      it.tr._period=p;
      const r=ref[normKeyStr(it.tr.t+' '+it.tr.a)];
      it.tr._trend=(r==null)?{type:'new'}:(r>it.rank?{type:'up',n:r-it.rank}:r<it.rank?{type:'down',n:it.rank-r}:{type:'same'});
    });
  });
  if(saveSnap){
    LIVE_PERIODS.forEach(p=>{ const d=liveData[p]; if(d&&d.items&&d.items.length) prevRanks[p]=periodRankMap(d.items); });
    try{ localStorage.setItem('ml_prev_ranks',JSON.stringify(prevRanks)); }catch(e){}
  }
}
async function buildLivePeriods(){
  const res={};
  await Promise.all([
    fetchDeezerChart(0,50,0).then(t=>{ res.dzDay=t; }).catch(()=>{}),
    fetchItunesTop('us',100).then(t=>{ res.itUS=t; }).catch(()=>{}),
    fetchItunesTop('gb',100).then(t=>{ res.itGB=t; }).catch(()=>{}),
    fetchItunesTop('de',100).then(t=>{ res.itDE=t; }).catch(()=>{}),
    fetchItunesTop('fr',100).then(t=>{ res.itFR=t; }).catch(()=>{}),
    fetchItunesTop('jp',100).then(t=>{ res.itJP=t; }).catch(()=>{}),
    Promise.all([132,116,106,152,197,165].map(gid=>fetchDeezerChart(gid,20,0).catch(()=>[])))
      .then(l=>{ res.dzGenres=l.reduce((a,b)=>a.concat(b),[]); }).catch(()=>{})
  ]);
  let built=false;
  const dayParts=[];
  if(res.itUS&&res.itUS.length) dayParts.push({tracks:res.itUS,weight:1.15});
  if(res.dzDay&&res.dzDay.length) dayParts.push({tracks:res.dzDay,weight:0.9});
  if(dayParts.length){ liveData.day={items:blendCharts(dayParts,50),updatedAt:Date.now(),label:'Apple Music'}; built=true; }
  const weekParts=[];
  if(res.itGB&&res.itGB.length) weekParts.push({tracks:res.itGB,weight:0.85});
  if(res.itUS&&res.itUS.length) weekParts.push({tracks:res.itUS,weight:0.7});
  if(res.dzDay&&res.dzDay.length) weekParts.push({tracks:res.dzDay,weight:0.8});
  if(weekParts.length){ liveData.week={items:blendCharts(weekParts,50),updatedAt:Date.now(),label:'Apple Music + Deezer'}; built=true; }
  const monthParts=[];
  if(res.itUS&&res.itUS.length) monthParts.push({tracks:res.itUS,weight:0.5});
  if(res.itGB&&res.itGB.length) monthParts.push({tracks:res.itGB,weight:0.65});
  if(res.itDE&&res.itDE.length) monthParts.push({tracks:res.itDE,weight:0.65});
  if(res.itFR&&res.itFR.length) monthParts.push({tracks:res.itFR,weight:0.5});
  if(res.itJP&&res.itJP.length) monthParts.push({tracks:res.itJP,weight:0.5});
  if(res.dzGenres&&res.dzGenres.length) monthParts.push({tracks:res.dzGenres,weight:0.55});
  if(monthParts.length){ liveData.month={items:blendCharts(monthParts,50),updatedAt:Date.now(),label:'Apple Music Global'}; built=true; }
  if(!liveData.day&&liveData.week){ liveData.day={items:liveData.week.items,updatedAt:Date.now(),label:'Apple Music'}; built=true; }
  if(!liveData.month&&liveData.week){ liveData.month={items:liveData.week.items,updatedAt:Date.now(),label:liveData.week.label}; built=true; }
  computeTrends(built);
  persistLive();
  try{ const topKeys=[]; ['day','week'].forEach(pp=>{ const dd=liveData[pp]; if(dd&&dd.items) dd.items.slice(0,6).forEach(it=>topKeys.push(it.key)); }); warmSiteSources(topKeys.filter((v,i,a)=>a.indexOf(v)===i),10); }catch(e){}
  return built;
}
function isLiveStale(){
  const stamps=[liveData.day,liveData.week,liveData.month].filter(Boolean).map(d=>d.updatedAt||0);
  if(!stamps.length) return true;
  return (Date.now()-Math.max.apply(null,stamps))>LIVE_TTL;
}
function ensureLive(){
  if(isLiveStale()||!liveData.day) refreshLive(false);
  setInterval(()=>{ if(typeof document==='undefined'||!document.hidden){ if(isLiveStale()) refreshLive(false); } },5*60*1000);
  if(typeof document!=='undefined'&&document.addEventListener){
    document.addEventListener('visibilitychange',()=>{ if(!document.hidden&&isLiveStale()) refreshLive(false); });
  }
}
async function refreshLive(manual){
  if(liveLoading) return;
  if(!manual && Date.now()-liveLastTry<60000) return;
  liveLoading=true; liveLastTry=Date.now();
  ['#chart-refresh','#home-live-refresh'].forEach(s=>{ const b=$(s); if(b) b.classList.add('spinning'); });
  let ok=false;
  try{ ok=await buildLivePeriods(); }catch(e){ ok=false; }
  liveFetchOk=ok; liveLoading=false;
  ['#chart-refresh','#home-live-refresh'].forEach(s=>{ const b=$(s); if(b) b.classList.remove('spinning'); });
  renderLiveHome();
  renderHomeHero();
  if(state.view==='chart') renderChart();
  if(manual) toast(ok?t('live_toast_ok'):t('live_fail'));
}
function liveUpdatedText(at){
  if(!at) return t('live_loading');
  const min=Math.max(0,Math.floor((Date.now()-at)/60000));
  const num=n=>state.lang==='fa'?String(n).toLocaleString('fa-IR'):String(n);
  if(min<1) return t('live_updated_now');
  if(min<60) return tf('live_updated_min',{n:num(min)});
  return tf('live_updated_hr',{n:num(Math.floor(min/60))});
}
function trendHTML2(tr){
  if(!tr||tr.type==='new') return '<span class="trend new">● NEW</span>';
  if(tr.type==='up') return '<span class="trend up">▲ '+tr.n+'</span>';
  if(tr.type==='down') return '<span class="trend down">▼ '+tr.n+'</span>';
  return '<span class="trend" style="color:var(--muted2)">—</span>';
}
function liveAboutText(tr){
  if(state.lang==='fa') return '«'+tr.t+'» از '+tr.a+' — آلبوم «'+tr.al+'»'+(tr._year?' ('+tr._year+')':'')+' • همین حالا رتبه #'+(tr._rank||'-')+' چارت زنده '+(tr._src||'')+'.';
  return '“'+tr.t+'” by '+tr.a+' — from the album “'+tr.al+'”'+(tr._year?' ('+tr._year+')':'')+'. Currently #'+(tr._rank||'-')+' on the '+(tr._src||'live')+' chart.';
}
function liveStatsText(tr){
  return state.lang==='fa'
    ? 'منبع زنده: '+(tr._src||'')+' • رتبه چارت: #'+(tr._rank||'-')+' • امتیاز موزیک‌لند: '+tr.s.sp
    : 'Live source: '+(tr._src||'')+' • Chart position: #'+(tr._rank||'-')+' • MusicLand Score: '+tr.s.sp;
}
function hasFullSource(key){ return !!(ytCache[key] || (mediaCache[key]&&mediaCache[key].full) || (state.downloads&&state.downloads[key])); }
function liveRow(item,opts){
  opts=opts||{};
  const tr=item.tr, key=item.key||tr._key;
  const isCur=state.current&&state.current.key===key;
  const isFav=state.favorites.includes(key);
  return `<div class="track ${isCur?'playing':''}" data-trackkey="${esc(key)}">
    <span class="rank ${item.rank<=3?'top':''}">${item.rank}</span><span class="t-eq"><i></i><i></i><i></i><i></i></span>
    <button class="t-play" onclick="playKey('${enc(key)}'${opts.ctx?`, '${opts.ctx}'`:''})" aria-label="Play">${icon(isCur&&state.playing?'pause':'play','sm')}</button>
    ${artHTML(key,{t:tr,c:null})}
    <div class="track-info"><b>${esc(tr.t)}</b><span class="artist-link" onclick="openLiveArtist('${enc(tr.a)}',${Number(tr._artistId)||0})">${esc(tr.a)}</span></div>
    <span class="trend-wrap">${trendHTML2(tr._trend)}</span>
    <span class="source-chip">${esc(tr._src||'Live')}</span>${tr._license?`<a class="source-chip" href="${esc(tr._license)}" target="_blank" rel="noopener" title="License" onclick="event.stopPropagation()">CC</a>`:''}
    ${hasFullSource(key)?'<span class="full-chip">'+t('full_tag')+'</span>':''}
    <span class="track-dur">${tr.d}</span>
    <span class="ml-badge" title="${I18N[state.lang].ml_score}">${tr.s.sp}</span>
    <div class="row-actions">
      <button class="act-btn ${isFav?'liked':''}" data-favkey="${esc(key)}" onclick="toggleFavKey('${enc(key)}')">${icon('heart')}</button>
      <button class="act-btn" onclick="addToPlaylistFlow('${enc(key)}')">${icon('plus')}</button>
      ${opts.removePl?`<button class="act-btn" style="opacity:1" onclick="moveInPlaylist('${opts.removePl}','${enc(key)}',-1)" aria-label="Move up"><span style="display:inline-block;transform:rotate(180deg)">${icon('chev-d')}</span></button><button class="act-btn" style="opacity:1" onclick="moveInPlaylist('${opts.removePl}','${enc(key)}',1)" aria-label="Move down">${icon('chev-d')}</button><button class="act-btn" style="opacity:1" onclick="removeFromPlaylist('${opts.removePl}','${enc(key)}')">${icon('x')}</button>`:''}
      <button class="act-btn" onclick="shareTrack('${enc(key)}')">${icon('share')}</button><button class="act-btn" onclick="showStory('${enc(key)}')">${icon('book')}</button>
    </div>
  </div>`;
}
function setLivePeriod(p){
  state.livePeriod=p;
  $$('#home-live-tabs .chip').forEach(ch=>ch.classList.toggle('active',ch.dataset.period===p));
  $$('#chart-period-tabs .chip').forEach(ch=>ch.classList.toggle('active',ch.dataset.period===p));
  renderLiveHome();
  if(state.view==='chart') renderChart();
}
function renderLiveHome(){
  const list=$('#home-live-list'); if(!list) return;
  const p=state.livePeriod||'day';
  const d=liveData[p];
  const up=$('#home-live-updated'); if(up) up.textContent=(d?liveUpdatedText(d.updatedAt):t('live_loading'))+' • '+t('src_'+p);
  if(!d||!d.items||!d.items.length){ list.innerHTML='<div class="skel"></div>'.repeat(5); return; }
  state.contexts['live:'+p]=d.items.map(x=>x.key);
  list.innerHTML=d.items.slice(0,5).map(it=>liveRow(it,{ctx:'live:'+p})).join('');
  bindArts(list);
}
function renderChart(){
  const p=state.livePeriod||'day';
  const d=liveData[p];
  const title=$('#chart-title'), sub=$('#chart-sub'), up=$('#chart-updated'), list=$('#chart-list'), status=$('#chart-status');
  if(!title||!list) return;
  $$('#chart-period-tabs .chip').forEach(ch=>ch.classList.toggle('active',ch.dataset.period===p));
  title.textContent=t('chart_top_'+p);
  sub.textContent=t('live_sub')+' • '+t('src_'+p);
  if(up) up.textContent=d?liveUpdatedText(d.updatedAt):'';
  if(status) status.innerHTML=(!liveLoading&&(!d||!d.items||!d.items.length))?'<p style="color:var(--muted);margin-bottom:14px;font-size:13.5px">'+t('live_fail')+'</p>':'';
  if(!d||!d.items||!d.items.length){ list.innerHTML=liveLoading?'<div class="skel"></div>'.repeat(8):'<p class="np-about" style="padding:8px 2px">'+t('live_fail')+'</p>'; return; }
  state.contexts['live:'+p]=d.items.map(x=>x.key);
  list.innerHTML=d.items.map(it=>liveRow(it,{ctx:'live:'+p})).join('');
  bindArts(list);
  warmResolve(d.items.map(x=>x.key),10);
}
$$('#home-live-tabs .chip').forEach(ch=>ch.addEventListener('click',()=>setLivePeriod(ch.dataset.period)));
$$('#chart-period-tabs .chip').forEach(ch=>ch.addEventListener('click',()=>setLivePeriod(ch.dataset.period)));
function liveCountryHTML(c){
  const code=STORE_MAP[c.id];
  if(!code) return `<div class="card"><p>${t('live_country_na')}</p><button class="btn btn-ghost btn-sm" style="margin-top:12px" onclick="showView('chart')">${icon('trend','sm')}${t('live_nav')}</button></div>`;
  const cached=countryLiveCache[c.id];
  if(!cached) return `<div class="track-list">${'<div class="skel"></div>'.repeat(6)}</div><p style="color:var(--muted);margin-top:10px;font-size:13px">${t('live_loading')}</p>`;
  if(cached.failed||!cached.items.length) return `<div class="card"><p>${t('live_country_na')}</p><button class="btn btn-ghost btn-sm" style="margin-top:12px" onclick="retryCountryLive('${c.id}')">${icon('refresh','sm')}${t('live_retry')}</button></div>`;
  return `<p class="live-updated" style="margin-bottom:12px">${icon('trend','xs')} ${t('live_country_title')} • Apple Music ${esc(cName(c))}</p><div class="track-list">${cached.items.map(it=>liveRow(it,{ctx:'live:country:'+c.id})).join('')}</div>`;
}
function retryCountryLive(id){ delete countryLiveCache[id]; renderCountryDetail(); }
async function loadCountryLive(id){
  const c=COUNTRIES.find(x=>x.id===id); if(!c) return;
  const code=STORE_MAP[id]; if(!code||countryLiveCache[id]) return;
  try{
    const items=await fetchItunesTop(code,50);
    items.forEach((it,i)=>{ it.rank=i+1; it.tr._rank=i+1; it.tr._period='country'; it.tr._trend={type:'new'}; });
    state.contexts['live:country:'+id]=items.map(x=>x.key);
    countryLiveCache[id]={items:items,at:Date.now()};
    persistLive();
  }catch(e){ countryLiveCache[id]={items:[],at:Date.now(),failed:true}; }
  if(state.tab==='live'&&state.countryId===id){ const panel=$('#panel-body'); if(panel){ panel.innerHTML=liveCountryHTML(c); bindArts(panel); } }
}

// ---------- VENUES / BUSINESS MODE ----------
const VENUES=[
{id:'cafe',icon:'coffee',grad:'linear-gradient(135deg,#78350f,#d97706)',en:'Café',fa:'کافه',descEn:'Warm acoustic sets for morning coffee and slow evenings.',descFa:'ست‌های آکوستیک گرم برای قهوه صبح و عصرهای آرام.',ranges:{energy:[25,70],dance:[0,62],acoustic:[55,100],electronic:[0,58],traditional:[0,95],modern:[0,85]},weights:{acoustic:.34,energy:.18,dance:.12,electronic:.12,traditional:.12,modern:.12},genres:['جاز','سنتی','پاپ','تلفیقی']},
{id:'restaurant',icon:'utensils',grad:'linear-gradient(135deg,#991b1b,#ef4444)',en:'Restaurant',fa:'رستوران',descEn:'Elegant background music that never fights the conversation.',descFa:'موسیقی پس‌زمینه شیک که هیچ‌وقت با گفتگو نمی‌جنگه.',ranges:{energy:[28,70],dance:[0,62],acoustic:[45,100],electronic:[0,60],traditional:[10,95],modern:[0,85]},weights:{acoustic:.30,traditional:.20,energy:.18,electronic:.12,dance:.10,modern:.10},genres:['سنتی','جاز','پاپ','شانسون']},
{id:'boutique',icon:'shirt',grad:'linear-gradient(135deg,#be185d,#ec4899)',en:'Boutique & Fashion',fa:'بوتیک و پوشاک',descEn:'Fresh, stylish sound that keeps shoppers browsing longer.',descFa:'صدای تازه و شیک که مشتری رو بیشتر نگه می‌داره.',ranges:{energy:[45,82],dance:[25,78],acoustic:[20,80],electronic:[25,80],modern:[50,100],traditional:[0,50]},weights:{modern:.26,dance:.22,electronic:.20,energy:.20,acoustic:.12},genres:['پاپ','الکترونیک','R&B']},
{id:'mall',icon:'bag',grad:'linear-gradient(135deg,#6d28d9,#a855f7)',en:'Shopping Mall',fa:'مرکز خرید',descEn:'Upbeat, friendly energy for busy retail floors.',descFa:'انرژی شاد و دوستانه برای طبقات شلوغ خرید.',ranges:{energy:[45,80],dance:[25,78],acoustic:[20,80],electronic:[20,82],modern:[45,100],traditional:[0,60]},weights:{dance:.24,energy:.22,modern:.20,electronic:.20,acoustic:.14},genres:['پاپ','الکترونیک','راک']},
{id:'amusement',icon:'ferris',grad:'linear-gradient(135deg,#f59e0b,#f43f5e)',en:'Amusement Park',fa:'شهربازی',descEn:'Pure joy at full volume — bright, fast and unforgettable.',descFa:'شادی خالص با تمام حجم — روشن، سریع و فراموش‌نشدنی.',ranges:{energy:[68,100],dance:[58,100],acoustic:[0,70],electronic:[25,95],modern:[40,100],traditional:[0,50]},weights:{energy:.30,dance:.30,electronic:.20,modern:.20},genres:['پاپ','رجئتون','فلامنکو','الکترونیک'],avoid:['متال صنعتی','راک صنعتی']},
{id:'entertainment',icon:'gamepad',grad:'linear-gradient(135deg,#4f46e5,#06b6d4)',en:'Entertainment Complex',fa:'مجتمع تفریحی',descEn:'Cinema lobbies, game zones and family halls, all covered.',descFa:'لابی سینما، گیم‌سنتر و سالن‌های خانوادگی — همه پوشش داده می‌شن.',ranges:{energy:[55,95],dance:[40,92],acoustic:[0,70],electronic:[35,100],modern:[55,100],traditional:[0,50]},weights:{energy:.26,electronic:.26,dance:.24,modern:.24},genres:['الکترونیک','پاپ','هیپ‌هاپ']},
{id:'sports',icon:'dumbbell',grad:'linear-gradient(135deg,#dc2626,#f97316)',en:'Sports & Gym',fa:'باشگاه ورزشی',descEn:'High-BPM fuel for workouts, classes and competitions.',descFa:'سوخت پرانرژی برای تمرین، کلاس‌ها و مسابقه‌ها.',ranges:{energy:[76,100],dance:[45,95],acoustic:[0,65],electronic:[20,100],modern:[40,100],traditional:[0,40]},weights:{energy:.38,dance:.22,electronic:.20,modern:.20},genres:['الکترونیک','هیپ‌هاپ','راک','رجئتون']},
{id:'hotel',icon:'building',grad:'linear-gradient(135deg,#854d0e,#eab308)',en:'Hotel & Lobby',fa:'هتل و لابی',descEn:'Refined calm for arrivals, lounges and fine dining.',descFa:'آرامش شیک برای پذیرش، لانژ و رستوران لوکس.',ranges:{energy:[12,60],dance:[0,52],acoustic:[50,100],electronic:[0,55],traditional:[15,95],modern:[0,80]},weights:{acoustic:.30,traditional:.20,energy:.18,electronic:.16,dance:.16},genres:['جاز','سنتی','شانسون','پاپ']},
{id:'salon',icon:'scissors',grad:'linear-gradient(135deg,#db2777,#f472b6)',en:'Salon & Barbershop',fa:'آرایشگاه',descEn:'A relaxed groove that makes waiting feel shorter.',descFa:'ریتمی ریلکس که زمان انتظار رو کوتاه‌تر حس می‌کنه.',ranges:{energy:[38,75],dance:[18,75],acoustic:[25,85],electronic:[10,75],modern:[20,90],traditional:[0,70]},weights:{dance:.24,energy:.22,acoustic:.22,electronic:.20,modern:.12},genres:['پاپ','R&B','الکترونیک']},
{id:'bookstore',icon:'book',grad:'linear-gradient(135deg,#065f46,#10b981)',en:'Bookstore',fa:'کتاب‌فروشی',descEn:'Quiet pages deserve quiet, beautiful sound.',descFa:'برای صفحه‌های آرام، صدایی آرام و زیبا.',ranges:{energy:[8,55],dance:[0,45],acoustic:[58,100],electronic:[0,42],traditional:[10,95],modern:[0,70]},weights:{acoustic:.40,traditional:.20,energy:.16,electronic:.12,dance:.12},genres:['سنتی','جاز','تلفیقی']},
{id:'spa',icon:'leaf',grad:'linear-gradient(135deg,#0f766e,#2dd4bf)',en:'Spa & Wellness',fa:'اسپا و تندرستی',descEn:'Breathing-room ambience for massage and meditation.',descFa:'فضای تنفسی برای ماساژ و مدیتیشن.',ranges:{energy:[0,45],dance:[0,35],acoustic:[55,100],electronic:[0,50],traditional:[15,100],modern:[0,60]},weights:{acoustic:.36,energy:.20,traditional:.20,electronic:.14,dance:.10},genres:['سنتی','تلفیقی','جاز']},
{id:'kids',icon:'smile',grad:'linear-gradient(135deg,#0284c7,#38bdf8)',en:'Kids & Family',fa:'کودک و خانواده',descEn:'Safe, happy, sing-along friendly tunes for little guests.',descFa:'آهنگ‌های شاد و امنِ هم‌خواندنی برای مهمان‌های کوچولو.',ranges:{energy:[45,85],dance:[40,92],acoustic:[40,95],electronic:[0,60],modern:[20,90],traditional:[0,80]},weights:{dance:.30,acoustic:.26,energy:.24,electronic:.20},genres:['پاپ','فلامنکو'],avoid:['هیپ‌هاپ','متال صنعتی','راک صنعتی','رجئتون']},
{id:'clinic',icon:'shield',grad:'linear-gradient(135deg,#0e7490,#22d3ee)',en:'Clinic Waiting Room',fa:'سالن انتظار درمانگاه',descEn:'Soothing sound that lowers stress while people wait.',descFa:'صدایی آرامش‌بخش که استرس انتظار رو کم می‌کنه.',ranges:{energy:[0,50],dance:[0,40],acoustic:[55,100],electronic:[0,45],traditional:[10,95],modern:[0,65]},weights:{acoustic:.34,energy:.20,traditional:.16,electronic:.16,dance:.14},genres:['سنتی','جاز','تلفیقی']},
{id:'supermarket',icon:'cart',grad:'linear-gradient(135deg,#15803d,#4ade80)',en:'Supermarket',fa:'سوپرمارکت',descEn:'Familiar, feel-good hits that keep the aisles moving.',descFa:'هیت‌های آشنا و حس‌خوب که راهروها رو روون نگه می‌دارن.',ranges:{energy:[35,72],dance:[10,68],acoustic:[30,85],electronic:[5,70],modern:[25,90],traditional:[0,85]},weights:{energy:.22,dance:.20,acoustic:.20,modern:.20,electronic:.18},genres:['پاپ','سنتی','راک']},
{id:'office',icon:'briefcase',grad:'linear-gradient(135deg,#334155,#64748b)',en:'Office & Coworking',fa:'دفتر کار و اشتراکی',descEn:'Focus-friendly background that keeps energy steady all day.',descFa:'پس‌زمینه دوستدار تمرکز که انرژی رو تمام روز ثابت نگه می‌داره.',ranges:{energy:[22,65],dance:[0,55],acoustic:[45,95],electronic:[8,72],modern:[15,90],traditional:[0,85]},weights:{acoustic:.30,energy:.20,electronic:.20,modern:.16,dance:.14},genres:['الکترونیک','جاز','تلفیقی','پاپ']},
{id:'nightclub',icon:'moon',grad:'linear-gradient(135deg,#312e81,#7c3aed)',en:'Nightclub',fa:'کلوپ شبانه',descEn:'Full-throttle dancefloor fuel until sunrise.',descFa:'سوخت رقص تا خود صبح با تمام قدرت.',ranges:{energy:[70,100],dance:[70,100],acoustic:[0,45],electronic:[55,100],modern:[50,100],traditional:[0,25]},weights:{dance:.34,electronic:.28,energy:.24,modern:.14},genres:['الکترونیک','رجئتون','پاپ'],avoid:['سنتی','متال صنعتی','جاز']},
{id:'lounge',icon:'martini',grad:'linear-gradient(135deg,#4c1d95,#c026d3)',en:'Bar & Lounge',fa:'بار و لانژ',descEn:'Smooth evening cocktails, deep grooves, low lights.',descFa:'کوکتل‌های عصرگاهی، ریتم‌های عمیق، نور کم.',ranges:{energy:[30,68],dance:[10,65],acoustic:[25,85],electronic:[20,80],modern:[25,90],traditional:[0,60]},weights:{electronic:.24,acoustic:.22,modern:.22,dance:.20,energy:.12},genres:['الکترونیک','جاز','R&B'],avoid:['متال صنعتی']},
{id:'wedding',icon:'heart',grad:'linear-gradient(135deg,#9d174d,#fda4af)',en:'Wedding Hall',fa:'تالار عروسی',descEn:'Romantic entrances, joyful first dances, all-night celebration.',descFa:'ورود رمانتیک، رقص اول شاد، جشن تا صبح.',ranges:{energy:[40,85],dance:[35,90],acoustic:[35,95],electronic:[0,65],modern:[20,95],traditional:[10,90]},weights:{acoustic:.26,dance:.24,traditional:.18,energy:.18,modern:.14},genres:['پاپ','سنتی','تلفیقی'],avoid:['متال صنعتی','راک صنعتی']},
{id:'cinema',icon:'film',grad:'linear-gradient(135deg,#172554,#2563eb)',en:'Cinema',fa:'سینما',descEn:'Cinematic lobbies and premiere nights with a silver-screen feel.',descFa:'لابی سینما و شب‌های اکران با حس پرده نقره‌ای.',ranges:{energy:[25,75],dance:[0,70],acoustic:[30,95],electronic:[15,85],modern:[20,95],traditional:[0,85]},weights:{modern:.24,electronic:.22,acoustic:.22,energy:.18,dance:.14},genres:['الکترونیک','تلفیقی','پاپ'],avoid:['متال صنعتی']},
{id:'airport',icon:'plane',grad:'linear-gradient(135deg,#075985,#0ea5e9)',en:'Airport & Terminal',fa:'فرودگاه و ترمینال',descEn:'Calm departures, steady arrivals, stress-free terminals.',descFa:'خروج آرام، ورود روان، ترمینال بدون استرس.',ranges:{energy:[15,62],dance:[0,55],acoustic:[40,95],electronic:[5,65],modern:[10,85],traditional:[0,85]},weights:{acoustic:.28,modern:.20,energy:.18,electronic:.18,dance:.16},genres:['تلفیقی','جاز','الکترونیک'],avoid:['متال صنعتی','رجئتون']},
{id:'pharmacy',icon:'medical',grad:'linear-gradient(135deg,#115e59,#14b8a6)',en:'Pharmacy',fa:'داروخانه',descEn:'Gentle background that soothes while people heal and wait.',descFa:'پس‌زمینه لطیف که هنگام درمان و انتظار آرامش می‌ده.',ranges:{energy:[0,48],dance:[0,38],acoustic:[55,100],electronic:[0,45],modern:[0,60],traditional:[10,95]},weights:{acoustic:.36,energy:.22,traditional:.20,electronic:.12,dance:.10},genres:['سنتی','تلفیقی','جاز'],avoid:['متال صنعتی','هیپ‌هاپ','رجئتون']},
{id:'jewelry',icon:'gem',grad:'linear-gradient(135deg,#92400e,#fbbf24)',en:'Jewelry Store',fa:'طلافروشی و جواهر',descEn:'Elegant sparkle for precious moments and quiet luxury.',descFa:'درخشش شیک برای لحظه‌های ارزشمند و لوکس آرام.',ranges:{energy:[20,62],dance:[0,55],acoustic:[45,98],electronic:[0,55],modern:[5,80],traditional:[15,95]},weights:{acoustic:.32,traditional:.20,modern:.18,energy:.16,electronic:.14},genres:['سنتی','جاز','شانسون'],avoid:['متال صنعتی','رجئتون','هیپ‌هاپ']},
{id:'furniture',icon:'home',grad:'linear-gradient(135deg,#7c2d12,#b45309)',en:'Furniture & Decor',fa:'مبلمان و دکوراسیون',descEn:'Cozy home vibes that help customers picture their space.',descFa:'حس گرم خونه که مشتری رو به تصور فضاش دعوت می‌کنه.',ranges:{energy:[25,65],dance:[0,58],acoustic:[45,100],electronic:[0,55],modern:[10,85],traditional:[10,95]},weights:{acoustic:.32,traditional:.20,energy:.18,modern:.16,electronic:.14},genres:['سنتی','جاز','تلفیقی'],avoid:['متال صنعتی']},
{id:'petshop',icon:'paw',grad:'linear-gradient(135deg,#a16207,#facc15)',en:'Pet Shop & Vet',fa:'پت‌شاپ و دامپزشکی',descEn:'Friendly tunes for furry customers and their humans.',descFa:'آهنگای دوستانه برای مشتری‌های پشمالو و آدم‌هاشون.',ranges:{energy:[35,75],dance:[25,75],acoustic:[45,95],electronic:[0,55],modern:[10,85],traditional:[0,80]},weights:{acoustic:.30,dance:.22,energy:.22,modern:.14,electronic:.12},genres:['پاپ','تلفیقی'],avoid:['متال صنعتی','راک صنعتی','هیپ‌هاپ','رجئتون']},
{id:'carshowroom',icon:'car',grad:'linear-gradient(135deg,#0f172a,#2563eb)',en:'Car Showroom',fa:'نمایشگاه خودرو',descEn:'Sleek, modern sound for gleaming machines and test drives.',descFa:'صدای شیک و مدرن برای ماشین‌های براق و تست‌درایو.',ranges:{energy:[45,85],dance:[20,80],acoustic:[10,75],electronic:[30,92],modern:[55,100],traditional:[0,40]},weights:{modern:.28,electronic:.26,energy:.24,dance:.22},genres:['الکترونیک','پاپ','راک'],avoid:['سنتی','جاز']},
{id:'bakery',icon:'cake',grad:'linear-gradient(135deg,#9a3412,#f97316)',en:'Bakery & Pastry',fa:'نانوایی و شیرینی‌فروشی',descEn:'Warm morning sweetness — fresh bread, fresh tunes.',descFa:'شیرینی گرم صبحگاهی — نون تازه، آهنگ تازه.',ranges:{energy:[30,68],dance:[5,62],acoustic:[55,100],electronic:[0,50],modern:[5,80],traditional:[15,95]},weights:{acoustic:.34,traditional:.22,energy:.18,modern:.14,electronic:.12},genres:['سنتی','جاز','تلفیقی'],avoid:['متال صنعتی','رجئتون']},
{id:'beachclub',icon:'umbrella',grad:'linear-gradient(135deg,#0891b2,#f97316)',en:'Beach & Pool Club',fa:'باشگاه ساحلی و استخر',descEn:'Sun, salt and chart-toppers by the pool and shore.',descFa:'آفتاب، دریا و آهنگای روز کنار استخر و ساحل.',ranges:{energy:[50,90],dance:[45,95],acoustic:[10,75],electronic:[25,90],modern:[35,100],traditional:[0,45]},weights:{dance:.28,energy:.26,electronic:.24,modern:.22},genres:['پاپ','رجئتون','الکترونیک'],avoid:['متال صنعتی','سنتی']},
{id:'museum',icon:'landmark',grad:'linear-gradient(135deg,#3730a3,#818cf8)',en:'Museum & Gallery',fa:'موزه و گالری',descEn:'Quiet reverence for art, history and slow walks.',descFa:'وقار آرام برای هنر، تاریخ و قدم‌های آهسته.',ranges:{energy:[5,52],dance:[0,42],acoustic:[55,100],electronic:[0,45],modern:[0,65],traditional:[15,100]},weights:{acoustic:.38,traditional:.22,energy:.16,electronic:.12,dance:.12},genres:['سنتی','تلفیقی','جاز'],avoid:['متال صنعتی','هیپ‌هاپ','رجئتون']},
{id:'teahouse',icon:'arch',grad:'linear-gradient(135deg,#7f1d1d,#d97706)',en:'Traditional Teahouse',fa:'قهوه‌خانه سنتی',descEn:'Samovar steam and timeless Persian melodies.',descFa:'بخار سماور و ملودی‌های جاودانه ایرانی.',ranges:{energy:[25,68],dance:[0,60],acoustic:[40,100],electronic:[0,40],modern:[0,60],traditional:[55,100]},weights:{traditional:.38,acoustic:.26,energy:.16,dance:.10,electronic:.10},genres:['سنتی','تلفیقی'],avoid:['متال صنعتی','الکترونیک','رجئتون','هیپ‌هاپ']},
{id:'university',icon:'gradcap',grad:'linear-gradient(135deg,#1e3a8a,#0d9488)',en:'University & Library',fa:'دانشگاه و کتابخانه',descEn:'Deep-focus sound for libraries, labs and late study halls.',descFa:'صدای تمرکز عمیق برای کتابخانه، آزمایشگاه و سالن مطالعه.',ranges:{energy:[18,62],dance:[0,52],acoustic:[48,98],electronic:[8,70],modern:[10,88],traditional:[0,90]},weights:{acoustic:.30,electronic:.20,energy:.18,modern:.18,dance:.14},genres:['تلفیقی','الکترونیک','جاز','سنتی'],avoid:['متال صنعتی','رجئتون']}
];
const VENUE_LIVE_GENRES={cafe:['jazz','soul','acoustic','folk','classical'],restaurant:['jazz','classical','soul','folk'],boutique:['pop','soul','electronic','dance'],mall:['pop','dance','electronic','rock'],amusement:['pop','dance','latin','kids','rock'],entertainment:['electronic','dance','pop','hip-hop','hip hop'],sports:['dance','electronic','hip-hop','rock','latin'],hotel:['jazz','classical','soul','lounge','chill'],salon:['pop','soul','electronic','dance'],bookstore:['classical','acoustic','folk','jazz'],spa:['ambient','classical','acoustic','chill'],kids:['kids','children','family','pop'],clinic:['classical','acoustic','jazz'],supermarket:['pop','rock','folk','soul'],office:['lo-fi','electronic','jazz','ambient','classical'],nightclub:['dance','electronic','house'],lounge:['jazz','soul','r&b','electronic','house','lounge'],wedding:['pop','soul','r&b','latin','classical'],cinema:['soundtrack','classical','electronic','pop'],airport:['chill','acoustic','jazz','classical','ambient'],pharmacy:['classical','acoustic','jazz'],jewelry:['classical','jazz','soul'],furniture:['acoustic','folk','jazz','soul','classical'],petshop:['pop','folk','acoustic','kids'],carshowroom:['electronic','pop','rock','hip-hop'],bakery:['folk','acoustic','jazz','classical','soul'],beachclub:['dance','latin','pop','electronic','house'],museum:['classical','acoustic','jazz'],teahouse:['folk','world','classical'],university:['classical','electronic','ambient','jazz','lo-fi']};
function estimateLiveDNA(g){
  g=String(g||'').toLowerCase();
  if(g.includes('dance')||g.includes('electronic')||g.includes('electro')||g.includes('house')) return {energy:88,dance:92,acoustic:15,electronic:85,traditional:0,modern:92};
  if(g.includes('latin')||g.includes('reggaet')) return {energy:82,dance:90,acoustic:35,electronic:50,traditional:20,modern:85};
  if(g.includes('hip')||g.includes('rap')) return {energy:78,dance:68,acoustic:25,electronic:40,traditional:0,modern:95};
  if(g.includes('rock')||g.includes('metal')||g.includes('alternative')) return {energy:84,dance:45,acoustic:30,electronic:35,traditional:0,modern:88};
  if(g.includes('kids')||g.includes('children')||g.includes('family')) return {energy:70,dance:75,acoustic:60,electronic:30,traditional:10,modern:70};
  if(g.includes('jazz')||g.includes('blues')) return {energy:45,dance:40,acoustic:75,electronic:25,traditional:20,modern:60};
  if(g.includes('classical')||g.includes('soundtrack')) return {energy:35,dance:15,acoustic:85,electronic:15,traditional:35,modern:45};
  if(g.includes('folk')||g.includes('acoustic')||g.includes('country')) return {energy:50,dance:40,acoustic:85,electronic:10,traditional:45,modern:55};
  if(g.includes('ambient')||g.includes('chill')||g.includes('lo-fi')||g.includes('lounge')) return {energy:30,dance:25,acoustic:70,electronic:45,traditional:15,modern:70};
  if(g.includes('r&b')||g.includes('soul')||g.includes('funk')) return {energy:60,dance:65,acoustic:45,electronic:35,traditional:5,modern:85};
  return {energy:68,dance:72,acoustic:35,electronic:50,traditional:5,modern:90};
}
function mapLiveGenre(g){
  g=String(g||'').toLowerCase();
  if(g.includes('dance')||g.includes('electronic')||g.includes('electro')||g.includes('house')||g.includes('ambient')) return 'الکترونیک';
  if(g.includes('hip')||g.includes('rap')) return 'هیپ‌هاپ';
  if(g.includes('rock')||g.includes('metal')||g.includes('alternative')) return 'راک';
  if(g.includes('latin')||g.includes('reggaet')) return 'رجئتون';
  if(g.includes('jazz')||g.includes('blues')) return 'جاز';
  if(g.includes('r&b')||g.includes('soul')||g.includes('funk')) return 'R&B';
  if(g.includes('folk')||g.includes('acoustic')||g.includes('country')||g.includes('world')) return 'سنتی';
  if(g.includes('classical')||g.includes('soundtrack')) return 'تلفیقی';
  if(g.includes('kids')||g.includes('children')||g.includes('family')) return 'پاپ';
  return 'پاپ';
}
let liveVenueCache=null;
function catalogNormSet(){
  if(window.__mlCatNorm) return window.__mlCatNorm;
  const s2=new Set(allTracks().map(x=>normKeyStr(x.t+' '+x.a)));
  window.__mlCatNorm=s2; return s2;
}
function liveDataSig(){ return ['day','week','month'].map(pp=>{ const d=liveData[pp]; return d?((d.updatedAt||0)+':'+((d.items||[]).length)):''; }).join('|'); }
function buildLiveVenueItems(){
  const sig=liveDataSig();
  if(liveVenueCache&&liveVenueCache.sig===sig) return liveVenueCache.byVenue;
  const pool=[]; const seen={};
  ['day','week','month'].forEach(pp=>{
    const items=(liveData[pp]&&liveData[pp].items)||[];
    const cap=pp==='month'?20:30;
    items.slice(0,cap).forEach((it,idx)=>{
      if(!it||!it.key||seen[it.key]) return;
      seen[it.key]=1;
      pool.push({key:it.key,tr:it.tr||{},rank:(typeof it.rank==='number')?it.rank:idx+1});
    });
  });
  const catNorm=catalogNormSet();
  const base=pool.map(it=>{
    const tr=it.tr||{};
    const g=String(tr._genre||'').toLowerCase();
    const flavor={genre:mapLiveGenre(g),dna:estimateLiveDNA(g)};
    const score=(typeof tr.score==='number')?tr.score:(tr.s?mlScore(tr.s):Math.max(55,100-it.rank));
    const tr2=Object.assign({},tr,{score:score});
    return {key:it.key,tr:tr2,flavor:flavor,_norm:normKeyStr((tr.t||'')+' '+(tr.a||''))};
  }).filter(it=>!catNorm.has(it._norm));
  const liveTopSets={};
  VENUES.forEach(v=>{ liveTopSets[v.id]=new Set(base.map(it=>({k:it.key,r:venueRawScore(it,v)})).sort((a,b)=>b.r-a.r).slice(0,15).map(x=>x.k)); });
  const byVenue={};
  VENUES.forEach(v=>{
    byVenue[v.id]=base.map(it=>{
      const raw=venueRawScore(it,v);
      const pen=simPenalty(v.id,it.key,liveTopSets,8,22);
      const pseudo={id:'live',flag:'🌐',fa:'چارت زنده',en:'Live Chart',genres:[it.flavor.genre],dna:it.flavor.dna};
      return {key:it.key,tr:it.tr,country:pseudo,flavor:it.flavor,match:raw,curated:Math.round(raw-pen)};
    }).sort((a,b)=>b.curated-a.curated||b.match-a.match);
  });
  liveVenueCache={sig:sig,byVenue:byVenue};
  return byVenue;
}
function liveVenueItems(venue){ return buildLiveVenueItems()[venue.id]||[]; }
function venueCount(venue){ return venueBaseList(venue).filter(it=>it.match>=70).length + liveVenueItems(venue).filter(it=>it.match>=80).length; }
const VENUE_MOODS=[
 {id:'all',test:null},
 {id:'happy',test:d=>d.dance>=60&&d.energy>=58},
 {id:'light',test:d=>d.energy<=72&&(d.acoustic>=48||d.electronic<=58)},
 {id:'focus',test:d=>d.acoustic>=52&&d.dance<=62},
 {id:'romantic',test:d=>d.acoustic>=48&&d.energy>=22&&d.energy<=82},
 {id:'party',test:d=>d.dance>=66&&d.energy>=70}
];
const venueBaseCache={};
function getVenue(id){ return VENUES.find(v=>v.id===id); }
function venueName(v){ return state.lang==='fa'?v.fa:v.en; }
function venueDesc(v){ return state.lang==='fa'?v.descFa:v.descEn; }
function dnaAffinity(dna,venue){
  let total=0,wsum=0;
  DNA_KEYS.forEach(dim=>{
    const w=(venue.weights&&venue.weights[dim])||0.05;
    const range=venue.ranges?venue.ranges[dim]:null;
    const val=dna[dim]||0;
    let sc=70;
    if(range){
      if(val<range[0]) sc=Math.max(0,100-(range[0]-val)*2.2);
      else if(val>range[1]) sc=Math.max(0,100-(val-range[1])*2.2);
      else sc=100;
    }
    total+=sc*w; wsum+=w;
  });
  return wsum?total/wsum:70;
}
// ---------- Per-track flavor + venue curation (v35) ----------
// Every song gets its OWN taste profile (genre + DNA), inferred from the
// artist, title keywords, platform-score pattern and era — not the country
// DNA shared by all its songs. Venues pick with a rarity penalty so the same
// global hits cannot headline every place, plus artist/country caps up top.
const flavorCache={};
const ARTIST_FLAVOR=[
 ['شادمهر','پاپ',{traditional:12,acoustic:8,energy:-6}],
 ['گوگوش','پاپ',{traditional:18,acoustic:15,energy:-12,modern:-16}],
 ['همایون شجریان','سنتی',{traditional:26,acoustic:22,energy:-26,dance:-26,modern:-10}],
 ['محسن یگانه','پاپ',{acoustic:10,energy:-12,traditional:6}],
 ['arash','پاپ',{dance:22,electronic:16,traditional:8}],
 ['weeknd','R&B',{electronic:14,dance:8,acoustic:-12}],
 ['taylor swift','پاپ',{acoustic:16,energy:-8,dance:-6}],
 ['billie eilish','تلفیقی',{electronic:18,energy:-24,dance:-16,acoustic:4}],
 ['kendrick','هیپ‌هاپ',{acoustic:-22,traditional:-12,energy:6}],
 ['ronson','پاپ',{dance:16,energy:10,acoustic:-5}],
 ['bruno mars','پاپ',{dance:16,energy:10,acoustic:-5}],
 ['ed sheeran','پاپ',{acoustic:18,dance:-4,electronic:-10}],
 ['adele','پاپ',{acoustic:20,energy:-22,dance:-28,electronic:-20}],
 ['dua lipa','پاپ',{dance:16,electronic:10}],
 ['coldplay','راک',{acoustic:8,energy:-8,modern:5}],
 ['arctic monkeys','راک',{energy:10,acoustic:-8}],
 ['stromae','الکترونیک',{dance:14,electronic:12,traditional:8}],
 ['daft punk','الکترونیک',{dance:18,electronic:25,acoustic:-20}],
 ['piaf','شانسون',{acoustic:22,energy:-18,dance:-15,traditional:15,modern:-30}],
 ['aya nakamura','R&B',{dance:12,electronic:8}],
 ['mylene farmer','پاپ',{electronic:10,energy:-6,traditional:5}],
 ['rammstein','راک صنعتی',{energy:22,dance:-5,acoustic:-35,electronic:10}],
 ['kraftwerk','الکترونیک',{electronic:30,acoustic:-30,energy:-5}],
 ['nena','راک',{energy:-5,modern:-20}],
 ['enigma','الکترونیک',{energy:-28,dance:-20,acoustic:5,traditional:20}],
 ['o-zone','پاپ',{dance:14,electronic:10,modern:-5}],
 ['rosalía','فلامنکو',{traditional:18,electronic:10,dance:6}],
 ['rosalia','فلامنکو',{traditional:18,electronic:10,dance:6}],
 ['enrique iglesias','رجئتون',{dance:16,electronic:8}],
 ['maná','راک',{acoustic:10,energy:-4}],
 ['mana','راک',{acoustic:10,energy:-4}],
 ['ana belén','پاپ',{traditional:12,energy:-12}],
 ['shakira','پاپ',{dance:18,traditional:6}],
 ['måneskin','راک',{energy:18,acoustic:-10}],
 ['maneskin','راک',{energy:18,acoustic:-10}],
 ['bocelli','اپرا',{acoustic:25,energy:-25,dance:-30,traditional:10}],
 ['celentano','پاپ',{energy:-10,traditional:12,modern:-20}],
 ['modugno','سنتی',{acoustic:18,energy:-15,modern:-35}],
 ['loredana','راک',{energy:-5,traditional:10}],
 ['yoasobi','پاپ',{dance:10,electronic:12,energy:6}],
 ['kenshi yonezu','پاپ',{acoustic:6,energy:-8}],
 ['hikaru utada','پاپ',{acoustic:12,energy:-14,modern:-5}],
 ['fujii kaze','تلفیقی',{acoustic:10,energy:-12}],
 ['x japan','راک',{energy:20,acoustic:-15}],
 ['bts','پاپ',{dance:14,electronic:10,energy:6}],
 ['psy','پاپ',{dance:22,energy:14}],
 ['blackpink','پاپ',{dance:14,electronic:12,energy:10}],
 ['newjeans','پاپ',{dance:8,electronic:12,energy:-2}],
 ['^iu$','پاپ',{acoustic:18,energy:-20,dance:-22}],
 ['anitta','رجئتون',{dance:18,electronic:8}],
 ['getz','جاز',{acoustic:25,energy:-20,dance:-10,electronic:-10}],
 ['joão gilberto','جاز',{acoustic:25,energy:-20,dance:-10,electronic:-10}],
 ['jorge ben','تلفیقی',{dance:12,acoustic:8}],
 ['ivete','پاپ',{dance:16,energy:10}],
 ['toquinho','تلفیقی',{acoustic:20,energy:-12}],
 ['soda stereo','راک',{energy:6,acoustic:-5}],
 ['charly garcía','راک',{energy:-2,traditional:5}],
 ['floricienta','پاپ',{dance:10,acoustic:10,energy:-4}],
 ['bad bunny','رجئتون',{dance:14,electronic:8,acoustic:-10}],
 ['trueno','هیپ‌هاپ',{energy:10,dance:5,acoustic:-18}],
 ['lafourcade','تلفیقی',{acoustic:16,traditional:14,energy:-10}],
 ['ritchie valens','راک',{energy:-5,traditional:10,modern:-30}],
 ['peso pluma','تلفیقی',{acoustic:12,traditional:10}],
 ['juan gabriel','پاپ',{traditional:14,acoustic:8,energy:-8}],
 ['arijit','پاپ',{acoustic:10,dance:-18,energy:-12,traditional:8}],
 ['rahman','تلفیقی',{electronic:8,traditional:12,dance:4}],
 ['pritam','پاپ',{dance:-8,acoustic:6,energy:-6}],
 ['keeravani','تلفیقی',{dance:14,electronic:6,traditional:8}],
 ['sukhwinder','پاپ',{dance:16,traditional:10}],
 ['tarkan','پاپ',{dance:18,electronic:8}],
 ['sezen aksu','پاپ',{acoustic:8,traditional:8,energy:-6}],
 ['sertab','پاپ',{dance:12,traditional:6}],
 ['ahmet kaya','سنتی',{acoustic:18,energy:-10,traditional:15}],
 ['teoman','راک',{acoustic:8,energy:-8}],
 ['abba','پاپ',{dance:16,acoustic:4,modern:-18}],
 ['avicii','الکترونیک',{dance:22,electronic:28,acoustic:-25}],
 ['eric prydz','الکترونیک',{dance:20,electronic:30,acoustic:-30}],
 ['shawn mendes','پاپ',{acoustic:10,dance:2}],
 ['ace of base','پاپ',{dance:12,electronic:8,modern:-12}],
 ['garrix','الکترونیک',{electronic:30,dance:20,acoustic:-32}],
 ['guetta','الکترونیک',{electronic:26,dance:20,acoustic:-28}],
 ['armin van buuren','الکترونیک',{electronic:26,dance:14,acoustic:-22,energy:6}],
 ['tiësto','الکترونیک',{electronic:26,dance:16,acoustic:-25}],
 ['tiesto','الکترونیک',{electronic:26,dance:16,acoustic:-25}],
 ['dj snake','الکترونیک',{electronic:24,dance:18,acoustic:-25}],
 ['drake','هیپ‌هاپ',{dance:10,acoustic:-12}],
 ['celine dion','پاپ',{acoustic:16,energy:-16,dance:-20}],
 ['leonard cohen','سنتی',{acoustic:26,energy:-30,dance:-35,modern:-15}],
 ['alanis','راک',{energy:8,acoustic:-2}],
 ['ac/dc','راک',{energy:22,acoustic:-18,dance:-10}],
 ['gotye','تلفیقی',{acoustic:10,electronic:8,energy:-8}],
 ['passenger','سنتی',{acoustic:28,energy:-22,dance:-25}],
 ['kid laroi','پاپ',{dance:8,electronic:8}],
 ['justin bieber','پاپ',{dance:8,electronic:8}],
 ['tame impala','تلفیقی',{electronic:14,acoustic:2,energy:-10}],
 ['burna boy','تلفیقی',{dance:14,traditional:8,electronic:4}],
 ['wizkid','تلفیقی',{dance:12,electronic:6,traditional:6}],
 ['davido','تلفیقی',{dance:14,energy:8}],
 ['tems','R&B',{acoustic:8,dance:-2,electronic:5}],
 ['victony','تلفیقی',{dance:12,electronic:4}],
 ['bob marley','تلفیقی',{acoustic:14,dance:2,energy:-6,traditional:8}],
 ['sean paul','پاپ',{dance:18,electronic:10}],
 ['shaggy','پاپ',{dance:14,electronic:6}],
 ['damian marley','هیپ‌هاپ',{dance:10,acoustic:-5,traditional:6}],
 ['buena vista','سنتی',{acoustic:20,traditional:22,dance:4,energy:-12}],
 ['velázquez','سنتی',{acoustic:20,energy:-20,traditional:15}],
 ['velazquez','سنتی',{acoustic:20,energy:-20,traditional:15}],
 ['lecuona','سنتی',{acoustic:24,energy:-15,traditional:18}],
 ['ibrahim ferrer','سنتی',{acoustic:18,traditional:20,energy:-8}],
 ['tito puente','سنتی',{dance:14,acoustic:6,traditional:16}],
 ['theodorakis','سنتی',{acoustic:16,traditional:20,energy:-8}],
 ['nana mouskouri','سنتی',{acoustic:20,energy:-18,traditional:14}],
 ['karaindrou','تلفیقی',{acoustic:26,energy:-28,dance:-30,electronic:-10}],
 ['sakis rouvas','پاپ',{dance:16,energy:10}],
 ['umm kulthum','سنتی',{traditional:30,acoustic:18,energy:-22,dance:-32}],
 ['amr diab','پاپ',{dance:14,traditional:12,electronic:4}],
 ['fairuz','سنتی',{traditional:24,acoustic:20,energy:-20}],
 ['nancy ajram','پاپ',{dance:12,traditional:8}],
 ['majida el roumi','سنتی',{acoustic:18,traditional:18,energy:-12}],
 ['marcel khalife','سنتی',{acoustic:20,traditional:22,energy:-15}],
 ['ahmad zahir','سنتی',{acoustic:14,traditional:16,energy:-6}],
 ['farhad darya','پاپ',{dance:8,traditional:10}],
 ['aryana sayeed','پاپ',{dance:14,electronic:6}],
 ['wahid qasemi','سنتی',{acoustic:18,traditional:18,energy:-8}],
 ['shabnam surayo','پاپ',{dance:12,traditional:6}],
 ['nusrat','سنتی',{traditional:28,acoustic:14,energy:-6,dance:-8}],
 ['atif aslam','پاپ',{acoustic:10,energy:-6}],
 ['rahat fateh','سنتی',{traditional:22,acoustic:14,energy:-10}],
 ['abida parveen','سنتی',{traditional:26,acoustic:16,energy:-16}],
 ['strings','پاپ',{acoustic:6,dance:2}],
 ['salvador sobral','سنتی',{acoustic:24,energy:-24,dance:-28}],
 ['mariza','سنتی',{traditional:20,acoustic:16,energy:-12}],
 ['amália','سنتی',{traditional:24,acoustic:18,energy:-18,modern:-30}],
 ['amalia rodrigues','سنتی',{traditional:24,acoustic:18,modern:-30}],
 ['branko','تلفیقی',{electronic:12,dance:8}],
 ['dino d\'santiago','تلفیقی',{dance:8,electronic:8}],
 ['alan walker','الکترونیک',{electronic:24,dance:10,acoustic:-15,energy:-2}],
 ['aurora','تلفیقی',{acoustic:14,electronic:8,energy:-10}],
 ['a-ha','پاپ',{electronic:8,dance:6,modern:-15}],
 ['sigrid','پاپ',{dance:8,electronic:6}],
 ['kygo','الکترونیک',{electronic:22,dance:14,acoustic:-18}],
 ['bird thongchai','پاپ',{traditional:10,acoustic:8,energy:-6}],
 ['carabao','راک',{acoustic:10,energy:2,modern:-8}],
 ['palmy','پاپ',{acoustic:8,dance:4,energy:-4}],
 ['tattoo colour','پاپ',{acoustic:6,electronic:6,dance:2}],
 ['billkin','پاپ',{acoustic:14,energy:-14,dance:-16}],
 ['raisa','پاپ',{acoustic:14,energy:-16,dance:-18}],
 ['tulus','جاز',{acoustic:16,energy:-14,dance:-12,electronic:-6}],
 ['dewa 19','راک',{energy:6,acoustic:-4}],
 ['sheila on 7','پاپ',{acoustic:10,energy:-12,dance:-6}],
 ['raim laode','سنتی',{acoustic:20,energy:-18,dance:-20}]
];
function normArtistName(a){ return String(a||'').toLowerCase().split(/\s*(ft\.|feat\.|featuring).*$/)[0].split('&')[0].trim(); }
function flavorOf(tr,country){
  const key=keyOf(country.id,tr.t);
  if(flavorCache[key]) return flavorCache[key];
  const dna={}; DNA_KEYS.forEach(d=>{ dna[d]=country.dna[d]||50; });
  const an=String(tr.a||'').toLowerCase();
  let genre=country.genres&&country.genres[0]?country.genres[0]:'پاپ';
  for(const entry of ARTIST_FLAVOR){
    const pat=entry[0], g=entry[1], mods=entry[2];
    const hit=pat.charAt(0)==='^' ? new RegExp(pat).test(an) : an.indexOf(pat)>-1;
    if(hit){ genre=g; DNA_KEYS.forEach(d=>{ if(mods[d]) dna[d]+=mods[d]; }); break; }
  }
  const tt=String(tr.t||'').toLowerCase();
  const tmods=mods=>{ DNA_KEYS.forEach(d=>{ if(mods[d]) dna[d]+=mods[d]; }); };
  if(/remix|sped up|nightcore|club mix/.test(tt)) tmods({electronic:14,dance:10,energy:8});
  if(/acoustic|unplugged/.test(tt)) tmods({acoustic:22,energy:-14,electronic:-14});
  if(/\blive\b|live at|concert/.test(tt)) tmods({energy:6,acoustic:-4});
  if(/instrumental|soundtrack|lullaby/.test(tt)) tmods({dance:-18,acoustic:14});
  if(/lo-fi|lofi|chill|sleep|piano/.test(tt)) tmods({energy:-18,dance:-14,electronic:-6});
  const s=tr.s||{};
  if(s.bc&&s.sp&&s.bc>=s.sp+4) tmods({acoustic:8,traditional:6});
  if(s.sc&&s.sp&&s.sc>=s.sp+4) tmods({electronic:8,dance:6});
  if(s.ap&&s.sp&&s.ap>=s.sp+3) tmods({acoustic:6});
  const y=+tr.y||2010;
  if(y<1980){ dna.modern-=16; dna.traditional+=8; }
  else if(y<1995){ dna.modern-=8; }
  else if(y>=2018){ dna.modern+=8; dna.electronic+=4; }
  const h1=parseInt(fnv1a(key,2166136261),16)>>>0, h2=parseInt(fnv1a(key,4242424242),16)>>>0;
  const hs=[h1,h2];
  DNA_KEYS.forEach((d,i)=>{ const h=hs[i%2]; dna[d]+=(((h>>(i*5))%29)-14); });
  DNA_KEYS.forEach(d=>{ dna[d]=Math.max(0,Math.min(100,Math.round(dna[d]))); });
  const f={genre:genre,dna:dna};
  flavorCache[key]=f;
  return f;
}
function venueRawScore(it,venue){
  const f=it.flavor||{genre:'پاپ',dna:(it.country&&it.country.dna)||{energy:60,dance:60,acoustic:50,electronic:50,traditional:20,modern:70}};
  let total=0,wsum=0;
  DNA_KEYS.forEach(dim=>{
    const w=(venue.weights&&venue.weights[dim])||0.05;
    const range=venue.ranges?venue.ranges[dim]:null;
    const val=f.dna[dim]||0;
    let sc=70;
    if(range){
      const lo=range[0], hi=range[1], mid=(lo+hi)/2, half=Math.max(8,(hi-lo)/2);
      if(val<lo) sc=Math.max(0,76-(lo-val)*4.2);
      else if(val>hi) sc=Math.max(0,76-(val-hi)*4.2);
      else sc=100-(Math.abs(val-mid)/half)*24;
    }
    total+=sc*w; wsum+=w;
  });
  let aff=wsum?total/wsum:70;
  if(venue.genres&&venue.genres.indexOf(f.genre)>-1) aff+=11;
  if(venue.avoid&&venue.avoid.indexOf(f.genre)>-1) aff-=30;
  aff=Math.max(0,Math.min(100,aff));
  const q=(it.tr&&typeof it.tr.score==='number')?it.tr.score:mlScore(it.tr&&it.tr.s);
  return Math.max(0,Math.min(100,Math.round(0.78*aff+0.22*q)));
}
function venueSuitability(tr,c,venue){
  return venueRawScore({tr:tr,country:c,flavor:flavorOf(tr,c)},venue);
}
const venueSimCache={};
function venueCenter(v){ const c={}; DNA_KEYS.forEach(dm=>{ const r=v.ranges&&v.ranges[dm]; c[dm]=r?(r[0]+r[1])/2:50; }); return c; }
function venueSim(a,b){
  const kc=a.id+'|'+b.id; if(venueSimCache[kc]!=null) return venueSimCache[kc];
  const ca=venueCenter(a), cb=venueCenter(b); let dist=0;
  DNA_KEYS.forEach(dm=>{ dist+=Math.abs(ca[dm]-cb[dm]); });
  const sim=Math.max(0,1-(dist/DNA_KEYS.length)/55);
  venueSimCache[kc]=sim; venueSimCache[b.id+'|'+a.id]=sim;
  return sim;
}
function simPenalty(vId,key,topSets,per,cap){
  const v=getVenue(vId); let pen=0;
  for(const uId in topSets){
    if(uId===vId) continue;
    if(topSets[uId].has(key)) pen+=per*(1-venueSim(v,getVenue(uId)));
  }
  return Math.min(cap,pen);
}
let venuePlaylistsCache=null;
function buildVenuePlaylists(){
  if(venuePlaylistsCache) return venuePlaylistsCache;
  const tracks=allTracks().map(x=>({key:keyOf(x.country.id,x.t),tr:x,country:x.country,flavor:flavorOf(x,x.country)}));
  const raw={};
  VENUES.forEach(v=>{ raw[v.id]=new Map(); tracks.forEach(t=>raw[v.id].set(t.key, venueRawScore(t,v))); });
  const topSets={};
  VENUES.forEach(v=>{ topSets[v.id]=new Set([...raw[v.id].entries()].sort((a,b)=>b[1]-a[1]).slice(0,40).map(([k])=>k)); });
  const out={};
  VENUES.forEach(v=>{
    const scored=tracks.map(t=>{
      const r=raw[v.id].get(t.key);
      const curated=Math.round(r-simPenalty(v.id,t.key,topSets,9,30));
      return {key:t.key,tr:t.tr,country:t.country,flavor:t.flavor,match:r,curated:curated};
    }).sort((a,b)=>b.curated-a.curated||b.tr.score-a.tr.score);
    const head=[], ac={}, cc={};
    for(const it of scored){
      if(head.length>=45) break;
      const an=normArtistName(it.tr.a), cn=it.country.id;
      if((ac[an]||0)>=2) continue;
      if((cc[cn]||0)>=(cn==='iran'?11:7)) continue;
      head.push(it); ac[an]=(ac[an]||0)+1; cc[cn]=(cc[cn]||0)+1;
    }
    const headSet=new Set(head.map(i=>i.key));
    out[v.id]=head.concat(scored.filter(i=>!headSet.has(i.key)));
  });
  venuePlaylistsCache=out;
  return out;
}
function venueBaseList(venue){
  if(venueBaseCache[venue.id]) return venueBaseCache[venue.id];
  const list=buildVenuePlaylists()[venue.id];
  venueBaseCache[venue.id]=list;
  return list;
}
function applyVenueFilters(venue){
  const f=state.vf;
  let list=venueBaseList(venue).slice();
  if(f.country!=='iran'&&!(f.country==='specific'&&f.countryId)) list=list.concat(liveVenueItems(venue));
  const mood=VENUE_MOODS.find(m=>m.id===f.mood);
  if(mood&&mood.test) list=list.filter(it=>mood.test(it.flavor?it.flavor.dna:it.country.dna));
  if(f.genre&&f.genre!=='all') list=list.filter(it=>it.flavor&&it.flavor.genre===f.genre);
  if(f.country==='iran') list=list.filter(it=>it.country.id==='iran');
  else if(f.country==='world') list=list.filter(it=>it.country.id!=='iran');
  else if(f.country==='specific'&&f.countryId) list=list.filter(it=>it.country.id===f.countryId);
  list=list.filter(it=>it.match>=f.minMatch);
  list=[...list];
  if(f.sort==='rated') list.sort((a,b)=>b.tr.score-a.tr.score);
  else if(f.sort==='energy') list.sort((a,b)=>(b.flavor?b.flavor.dna.energy:b.country.dna.energy)-(a.flavor?a.flavor.dna.energy:a.country.dna.energy));
  else if(f.sort==='calm') list.sort((a,b)=>(a.flavor?a.flavor.dna.energy:a.country.dna.energy)-(b.flavor?b.flavor.dna.energy:b.country.dna.energy));
  else list.sort((a,b)=>((b.curated||0)-(a.curated||0))||b.match-a.match||b.tr.score-a.tr.score);
  return list;
}
function openVenue(id){ if(state.venueId!==id) state.vf={mood:'all',genre:'all',country:'all',countryId:'',minMatch:70,sort:'match',shuffle:false}; state.venueId=id; showView('venue'); }
function vfSet(key,val){ state.vf[key]=(key==='genre')?dec(val):val; renderVenueDetail(); }
function vfSeg(val){ state.vf.country=val; state.vf.countryId=''; renderVenueDetail(); }
function vfCountrySelect(sel){
  if(sel&&sel.value){ state.vf.country='specific'; state.vf.countryId=sel.value; }
  else { state.vf.country='all'; state.vf.countryId=''; }
  renderVenueDetail();
}
function vfMatch(v){
  state.vf.minMatch=+v;
  const el=$('#vf-match-val'); if(el) el.textContent=v+'%';
  clearTimeout(window._vfT);
  window._vfT=setTimeout(()=>renderVenueDetail(),280);
}
function vfShuffle(){ state.vf.shuffle=!state.vf.shuffle; renderVenueDetail(); }
function resetVenueFilters(){ state.vf={mood:'all',genre:'all',country:'all',countryId:'',minMatch:70,sort:'match',shuffle:false}; renderVenueDetail(); }
function venueArcOrder(items){
  if(!items||items.length<3) return (items||[]).map(it=>it.key);
  const first=items[0].key;
  const rest=items.slice(1);
  const hi=rest.filter(it=>(it.flavor?it.flavor.dna.energy:50)>=60);
  const lo=rest.filter(it=>(it.flavor?it.flavor.dna.energy:50)<60);
  const out=[first]; let a=0,b=0;
  while(a<hi.length||b<lo.length){ if(a<hi.length) out.push(hi[a++].key); if(b<lo.length) out.push(lo[b++].key); }
  return out;
}
function playVenue(){
  const v=getVenue(state.venueId); if(!v) return;
  const items=applyVenueFilters(v);
  if(!items.length){ toast(t('venue_empty')); return; }
  state.contexts['venue']=venueArcOrder(items);
  if(state.vf.shuffle&&!state.shuffle){ state.shuffle=true; syncShuffleBtn(); }
  if(state.repeat!=='all'){ state.repeat='all'; syncRepeatBtn(); }
  playKey(enc(items[0].key),'venue');
  toast(tf('venue_now_playing',{v:venueName(v)}));
}
function venueRow(it){
  const tr=it.tr, c=it.country, key=it.key, match=it.match;
  const isCur=state.current&&state.current.key===key;
  const isFav=state.favorites.includes(key);
  const mcls=match>=85?'hi':match>=70?'mid':'lo';
  return `<div class="track ${isCur?'playing':''}" data-trackkey="${esc(key)}">
    <span class="t-eq"><i></i><i></i><i></i><i></i></span>
    <button class="t-play" onclick="playKey('${enc(key)}','venue')" aria-label="Play">${icon(isCur&&state.playing?'pause':'play','sm')}</button>
    ${artHTML(key,{t:tr,c:c})}
    <div class="track-info"><b>${esc(tr.t)}</b><span>${esc(tr.a)} • ${esc(cName(c))} ${c.flag}</span></div>
    <span class="venue-genres"><span class="genre">${esc(genreName(it.flavor?it.flavor.genre:(c.genres[0]||'')))}</span></span>
    <div class="scores">${platformBar('Spotify',tr.s.sp,'#1db954')}${platformBar('Apple',tr.s.ap,'#fa2d48')}${platformBar('SoundCloud',tr.s.sc,'#ff7700')}${platformBar('Bandcamp',tr.s.bc,'#629aa9')}</div>
    <span class="track-dur">${tr.d}</span>
    ${tr._live?`<span class="source-chip">${esc(tr._src||'Live')}</span>`:``}<span class="match-badge ${mcls}" title="${t('vf_minmatch')}">${match}%</span>
    <span class="ml-badge" title="${t('ml_score')}">${tr.score}</span>
    <div class="row-actions">
      <button class="act-btn ${isFav?'liked':''}" data-favkey="${esc(key)}" onclick="toggleFavKey('${enc(key)}')">${icon('heart')}</button>
      <button class="act-btn" onclick="addToPlaylistFlow('${enc(key)}')">${icon('plus')}</button>
      <button class="act-btn" onclick="shareTrack('${enc(key)}')">${icon('share')}</button><button class="act-btn" onclick="showStory('${enc(key)}')">${icon('book')}</button>
    </div>
  </div>`;
}
function renderVenuesHome(){
  const box=$('#venues-home'); if(!box) return;
  box.innerHTML=`
    <div class="page-head"><div class="eyebrow">${t('venues_eyebrow')}</div><h1>${t('venues_title')}</h1><p>${t('venues_sub')}</p></div>
    <div class="venue-grid" style="margin-top:22px">${VENUES.map(v=>{
      const n=venueCount(v);
      return `<div class="venue-tile" style="background:${v.grad}" onclick="openVenue('${v.id}')">
        <span class="vi">${icon(v.icon,'xl')}</span>
        <b>${esc(venueName(v))}</b><p>${esc(venueDesc(v))}</p>
        <span class="venue-n">${icon('note','xs')} ${n} ${t('venue_top_tracks')}</span>
      </div>`; }).join('')}</div>`;
}
function renderHomeVenues(){
  const box=$('#home-venues'); if(!box) return;
  const picks=['cafe','restaurant','boutique','sports','amusement','hotel','mall','spa'];
  box.innerHTML=picks.map(id=>{
    const v=getVenue(id); if(!v) return '';
    const n=venueCount(v);
    return `<div class="venue-mini" style="background:${v.grad}" onclick="openVenue('${v.id}')">
      <span class="vi">${icon(v.icon)}</span>
      <div><b>${esc(venueName(v))}</b><span>${n} ${t('venue_top_tracks')}</span></div>
    </div>`;
  }).join('');
}
function renderVenueDetail(){
  const v=getVenue(state.venueId);
  if(!v){ showView('venues'); return; }
  const f=state.vf;
  const base=venueBaseList(v);
  const items=applyVenueFilters(v);
  state.contexts['venue']=items.map(it=>it.key);
  const gc={}; base.forEach(it=>{ const g=it.flavor?it.flavor.genre:(it.country.genres[0]||''); if(g) gc[g]=(gc[g]||0)+1; });
  const genreList=Object.entries(gc).sort((a,b)=>b[1]-a[1]).slice(0,10).map(x=>x[0]);
  const strong=base.filter(it=>it.match>=85).length+liveVenueItems(v).filter(it=>it.match>=85).length;
  const top20=base.slice(0,20);
  const avgMatch=top20.length?Math.round(top20.reduce((a,b)=>a+b.match,0)/top20.length):0;
  const topGenres=Object.entries(gc).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>genreName(x[0])).join(' • ');
  const moodChips=VENUE_MOODS.map(m=>`<button class="chip ${f.mood===m.id?'active':''}" onclick="vfSet('mood','${m.id}')">${t('vm_'+m.id)}</button>`).join('');
  const genreChips=`<button class="chip ${f.genre==='all'?'active':''}" onclick="vfSet('genre','all')">${t('reg_all')}</button>`
    + genreList.map(g=>`<button class="chip ${f.genre===g?'active':''}" onclick="vfSet('genre','${enc(g)}')">${esc(genreName(g))}</button>`).join('');
  const segBtn=(val,label)=>`<button class="${f.country===val?'active':''}" onclick="vfSeg('${val}')">${label}</button>`;
  const countryOpts=`<option value="">${t('vc_specific')}</option>`+COUNTRIES.map(cw=>`<option value="${cw.id}" ${f.country==='specific'&&f.countryId===cw.id?'selected':''}>${cw.flag} ${esc(cName(cw))}</option>`).join('');
  const sortOpts=[['match',t('vs_match')],['rated',t('vs_rated')],['energy',t('vs_energy')],['calm',t('vs_calm')]]
    .map(([val,label])=>`<option value="${val}" ${f.sort===val?'selected':''}>${label}</option>`).join('');
  $('#venue-detail').innerHTML=`
    <button class="see-all" onclick="showView('venues')"><svg class="ic sm flip"><use href="#i-chev-l"/></svg><span>${t('venue_back')}</span></button>
    <div class="country-hero">
      <div class="ch-banner" style="background:${v.grad}">
        <div class="ch-inner">
          <div class="venue-hero-icon">${icon(v.icon,'xl')}</div>
          <h1 style="font-size:clamp(28px,4.4vw,40px)">${esc(venueName(v))}</h1>
          <p>${esc(venueDesc(v))}</p>
          <div class="ch-actions">
            <button class="btn btn-primary" onclick="playVenue()">${icon('play','sm')}${t('venue_play_btn')}</button>
            <button class="btn ${f.shuffle?'btn-grad':'btn-ghost'}" onclick="vfShuffle()">${icon('shuffle','sm')}${t('shuffle')}</button>
            <button class="btn btn-ghost" onclick="startRadio('venue','${v.id}')">${icon('radio','sm')}${t('radio_btn')}</button>
            <button class="btn btn-ghost" onclick="saveVenuePlaylist()">${icon('plus','sm')}${t('save_venue_playlist')}</button>
          </div>
          <div class="ch-stats">
            <div class="ch-stat"><b>${strong}</b><span>${t('venue_strong')}</span></div>
            <div class="ch-stat"><b>${avgMatch}%</b><span>${t('venue_avg_match')}</span></div>
            <div class="ch-stat"><b>${esc(topGenres)}</b><span>${t('vf_genre')}</span></div>
          </div>
        </div>
      </div>
    </div>
    <div class="card filter-card">
      <div class="filter-row"><span class="filter-label">${t('vf_mood')}</span><div class="chips-scroll">${moodChips}</div></div>
      <div class="filter-row"><span class="filter-label">${t('vf_genre')}</span><div class="chips-scroll">${genreChips}</div></div>
      <div class="filter-row"><span class="filter-label">${t('vf_country')}</span>
        <div class="seg">${segBtn('all',t('reg_all'))}${segBtn('iran',t('vc_iran'))}${segBtn('world',t('vc_world'))}</div>
        <select class="ml-select" onchange="vfCountrySelect(this)">${countryOpts}</select>
      </div>
      <div class="filter-row">
        <span class="filter-label">${t('vf_minmatch')}</span>
        <input type="range" min="50" max="95" step="1" value="${f.minMatch}" oninput="vfMatch(this.value)" style="width:190px;accent-color:var(--pink)" aria-label="${t('vf_minmatch')}">
        <b id="vf-match-val" style="min-width:44px">${f.minMatch}%</b>
        <span class="filter-label" style="min-width:auto">${t('vf_sort')}</span>
        <select class="ml-select" onchange="vfSet('sort',this.value)">${sortOpts}</select>
        <button class="btn btn-ghost btn-sm" style="margin-inline-start:auto" onclick="resetVenueFilters()">${icon('x','sm')}${t('venue_reset')}</button>
      </div>
    </div>
    <p class="venue-count">${tf('venue_matches',{n:items.length})}</p>
    <div class="venue-genre-chips">${genreList.slice(0,5).map(g=>`<span class="genre">${esc(genreName(g))} ×${gc[g]}</span>`).join('')}</div>
    ${items.length?`<div class="track-list">${items.map(venueRow).join('')}</div>`
      :`<div class="card" style="text-align:center;padding:36px 20px"><p style="color:var(--muted)">${t('venue_empty')}</p><button class="btn btn-primary btn-sm" style="margin-top:14px" onclick="resetVenueFilters()">${t('venue_reset')}</button></div>`}`;
  bindArts();
}

// ---------- SERVER API (auto-detected; local mode fallback) ----------
let apiMode=false;
let apiPending=null;
let syncTimer=null;
let syncing=false;
const API_BASE=(window.ML_API_BASE||'').replace(/\/+$/,'');
async function apiFetch(path,opts){
  const r=await fetch(API_BASE+'/api'+path,opts||{});
  let j={};
  try{ j=await r.json(); }catch(e){}
  return {status:r.status,data:j};
}

/* ===== PWA install (phone app) ===== */
let deferredInstallPrompt=null;
window.addEventListener('beforeinstallprompt',function(e){
  e.preventDefault(); deferredInstallPrompt=e;
  const b=document.getElementById('install-btn'); if(b) b.classList.add('install-ready'); const f=document.getElementById('install-fab'); if(f) f.classList.add('install-ready');
});
window.addEventListener('appinstalled',function(){
  deferredInstallPrompt=null; closeInstall();
  const b=document.getElementById('install-btn'); if(b) b.style.display='none'; const f=document.getElementById('install-fab'); if(f) f.style.display='none';
  toast(t('install_done'));
});
/* install buttons stay visible; appinstalled hides them after a real install */
function installApp(){
  if(deferredInstallPrompt){ promptInstallNow(); return; }
  openInstallModal();
}
function promptInstallNow(){
  if(!deferredInstallPrompt){ openInstallModal(); return; }
  deferredInstallPrompt.prompt();
  deferredInstallPrompt.userChoice.then(function(){ deferredInstallPrompt=null; closeInstall(); }).catch(function(){ openInstallModal(); });
}
function openInstallModal(){
  const m=document.getElementById('install-modal'); if(!m) return;
  const body=document.getElementById('install-modal-body');
  body.innerHTML='<div class="install-head"><span class="install-ic">♪</span><div><h3>'+t('install_title')+'</h3><p>'+t('install_sub')+'</p></div></div>'+
    '<div class="install-steps"><h4>🤖 '+t('install_android')+'</h4><p>'+t('install_android_steps')+'</p>'+
    '<h4>🍎 '+t('install_ios')+'</h4><p>'+t('install_ios_steps')+'</p></div>';
  const nb=document.getElementById('install-now-btn');
  if(nb) nb.style.display=deferredInstallPrompt?'':'none';
  m.classList.add('open');
}
function closeInstall(){ const m=document.getElementById('install-modal'); if(m) m.classList.remove('open'); }
function authHeaders(){
  let tok=null;
  try{ tok=localStorage.getItem('ml_token'); }catch(e){}
  return tok?{Authorization:'Bearer '+tok}:{};
}
async function apiPost(path,body){
  return apiFetch(path,{method:'POST',headers:Object.assign({'Content-Type':'application/json'},authHeaders()),body:JSON.stringify(body||{})});
}
async function apiGet(path){ return apiFetch(path,{headers:authHeaders()}); }
function collectSyncData(){
  return {favorites:state.favorites,visited:state.visited,playlists:state.playlists,history:state.history,following:state.following,xp:state.xp,plays:state.plays,listenSec:state.listenSec,quizBest:state.quizBest};
}
function queueDataSync(){
  if(!apiMode||syncing) return;
  let tok=null;
  try{ tok=localStorage.getItem('ml_token'); }catch(e){}
  if(!tok) return;
  clearTimeout(syncTimer);
  syncTimer=setTimeout(async()=>{
    try{ await apiPost('/me/data',{data:collectSyncData()}); }catch(e){}
  },800);
}
async function syncFromServer(){
  try{
    const r=await apiGet('/me/data');
    if(r.status!==200||!r.data||!r.data.data) return;
    const d=r.data.data;
    syncing=true;
    if(Array.isArray(d.favorites)) state.favorites=d.favorites;
    if(Array.isArray(d.visited)) state.visited=d.visited;
    if(Array.isArray(d.playlists)) state.playlists=d.playlists;
    if(Array.isArray(d.history)) state.history=d.history;
    if(Array.isArray(d.following)) state.following=d.following;
    if(typeof d.xp==='number') state.xp=d.xp;
    if(d.plays&&typeof d.plays==='object') state.plays=d.plays;
    if(typeof d.listenSec==='number') state.listenSec=d.listenSec;
    if(typeof d.quizBest==='number') state.quizBest=d.quizBest;
    save(); saveStats();
    syncing=false;
    renderAll();
  }catch(e){ syncing=false; }
}
function finishApiLogin(data){
  try{ localStorage.setItem('ml_token',data.token); }catch(e){}
  apiPending=null;
  hideOtpUI();
  const u=data.user||{};
  state.isAdmin=!!u.admin;
  setSession({id:u.id,name:u.name,contact:u.contact,isAdmin:!!u.admin});
  updateAdminUI();
  syncFromServer();
  toast(tf('auth_welcome',{n:String(u.name||'Admin').split(' ')[0]}));
}
async function verifyOtpApi(){
  const v=fieldVal('#otp-input').trim();
  const p=apiPending;
  try{
    if(p.mode==='signup'){
      const r=await apiPost('/auth/register',{name:p.name,contact:p.contact,password:p.password,code:v});
      if(r.status!==200||!r.data.token){
        authErr('#otp-err',r.data.error==='expired'?'otp_expired':(r.data.error==='too_many'?'otp_too_many':'otp_wrong'));
        return;
      }
      finishApiLogin(r.data);
    } else {
      const r=await apiPost('/auth/login/verify',{contact:p.contact,code:v});
      if(r.status!==200||!r.data.token){
        authErr('#otp-err',r.data.error==='expired'?'otp_expired':(r.data.error==='too_many'?'otp_too_many':'otp_wrong'));
        return;
      }
      finishApiLogin(r.data);
    }
  }catch(e){ authErr('#otp-err','otp_wrong'); }
}
async function apiInit(){
  try{
    const h=await apiFetch('/health');
    if(!h.data||h.data.ok!==true) return;
    apiMode=true;
    let tok=null;
    try{ tok=localStorage.getItem('ml_token'); }catch(e){}
    if(!tok) return;
    const me=await apiGet('/me');
    if(me.status===200&&me.data.user){
      const u=me.data.user;
      state.isAdmin=!!u.admin;
      setSession({id:u.id,name:u.name,contact:u.contact,isAdmin:!!u.admin});
      updateAdminUI();
      await syncFromServer();
    } else {
      try{ localStorage.removeItem('ml_token'); }catch(e){}
    }
  }catch(e){}
}
function adminUsersHTML(list){
  if(!list||!list.length) return `<p style="color:var(--muted);margin-top:8px">${t('admin_users_empty')}</p>`;
  return `<div class="admin-users">${list.slice().sort((a,b)=>b.createdAt-a.createdAt).map(u=>`<div class="admin-user-row"><span class="user-avatar sm">${esc(String(u.name||'?').trim().charAt(0).toUpperCase())}</span><div class="admin-user-meta"><b>${esc(u.name)}</b><small>${esc(maskContact(u.contact||''))} • ${new Date(u.createdAt).toLocaleDateString(state.lang==='fa'?'fa-IR':'en-US')}</small></div><button class="act-btn" onclick="deleteUser('${u.id}')">${icon('x')}</button></div>`).join('')}</div>`;
}

// ---------- AUTH / USER ACCOUNTS ----------
function loadUsers(){ try{ return JSON.parse(localStorage.getItem('ml_users')||'[]'); }catch(e){ return []; } }
function saveUsers(u){ try{ localStorage.setItem('ml_users',JSON.stringify(u)); }catch(e){} }
function hashPassword(contact,pass){ return fnv1a('ml-user:'+contact+':'+pass,2166136261)+fnv1a('ml-user:'+contact+':'+pass,4242424242); }
function validContact(c){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c)||/^09\d{9}$/.test(c); }
function maskContact(c){
  if(!c) return '';
  if(c.includes('@')){ const p=c.split('@'); return (p[0].slice(0,2)+'•••@'+p[1]); }
  return c.length>7 ? c.slice(0,4)+'•••'+c.slice(-4) : c;
}
function setSession(user){
  state.currentUser=user;
  try{ localStorage.setItem('ml_session',String(user.id)); }catch(e){}
  updateAuthGate(); updateUserUI();
}
function clearSession(){
  state.currentUser=null;
  try{ localStorage.removeItem('ml_session'); }catch(e){}
  updateAuthGate(); updateUserUI();
}
function updateAuthGate(){
  const g=$('#auth-gate');
  if(g) g.style.display=state.currentUser?'none':'flex';
}
function updateUserUI(){
  const chip=$('#user-chip'); if(!chip) return;
  const u=state.currentUser;
  if(!u){ chip.style.display='none'; return; }
  chip.style.display='flex';
  const av=$('#user-avatar'); if(av) av.textContent=String(u.name||'?').trim().charAt(0).toUpperCase();
  const nm=$('#user-name'); if(nm) nm.textContent=u.isAdmin?t('admin_role'):u.name;
  const ct=$('#user-contact'); if(ct) ct.textContent=maskContact(u.contact||'');
}
function authTab(which){
  const li=which==='login';
  const lf=$('#auth-login-form'), sf=$('#auth-signup-form');
  if(lf) lf.style.display=li?'flex':'none';
  if(sf) sf.style.display=li?'none':'flex';
  const lt=$('#auth-tab-login'), st=$('#auth-tab-signup');
  if(lt) lt.classList.toggle('active',li);
  if(st) st.classList.toggle('active',!li);
}
function authErr(sel,key){
  const el=$(sel);
  if(el) el.textContent=key?t(key):'';
}
function fieldVal(sel){ const el=$(sel); return el?(el.value||''):''; }
async function signupUser(){
  const name=fieldVal('#su-name').trim();
  const contact=normalizeAdminInput(fieldVal('#su-contact'));
  const pass=fieldVal('#su-pass');
  authErr('#su-err',null);
  if(!name||!contact||!pass) return authErr('#su-err','auth_err_fields');
  if(!validContact(contact)) return authErr('#su-err','auth_err_contact');
  if(pass.length<6) return authErr('#su-err','auth_err_pass');
  if(ADMIN_HASHES.includes(adminHash(contact))) return authErr('#su-err','auth_err_admin');
  const users=loadUsers();
  if(users.some(u=>u.contact===contact)) return authErr('#su-err','auth_err_exists');
  const pe=$('#su-pass'); if(pe) pe.value='';
  if(apiMode){
    if(isPhoneContact(contact)){
      const r=await apiPost('/auth/otp/request',{contact:contact,purpose:'register'});
      if(r.status!==200) return authErr('#su-err','auth_err_contact');
      apiPending={mode:'signup',contact:contact,name:name,password:pass};
      showOtpUI();
      if(r.data.devCode){ const dEl=$('#otp-demo-code'); if(dEl) dEl.textContent=r.data.devCode; const sub=$('#otp-sub'); if(sub) sub.textContent=tf('otp_sub',{c:contact}); }
      startOtpTimer();
      toast(tf('otp_sent',{c:maskContact(contact)}));
      return;
    }
    const r=await apiPost('/auth/register',{name:name,contact:contact,password:pass});
    if(r.status!==200||!r.data.token) return authErr('#su-err',r.data.error==='exists'?'auth_err_exists':'auth_err_invalid');
    finishApiLogin(r.data);
    return;
  }
  if(isPhoneContact(contact)){
    sendOtp('signup',{contact:contact,name:name,passHash:hashPassword(contact,pass)});
    return;
  }
  const user={id:'u'+Date.now(),name:name,contact:contact,pass:hashPassword(contact,pass),createdAt:Date.now()};
  users.push(user); saveUsers(users);
  setSession(user);
  toast(tf('auth_welcome',{n:name.split(' ')[0]}));
}
async function loginUser(){
  const contact=normalizeAdminInput(fieldVal('#li-contact'));
  const pass=fieldVal('#li-pass');
  authErr('#login-err',null);
  if(!contact||!pass) return authErr('#login-err','auth_err_fields');
  if(ADMIN_HASHES.includes(adminHash(contact))) return authErr('#login-err','admin_use_panel');
  if(apiMode){
    const r=await apiPost('/auth/login',{contact:contact,password:pass});
    if(r.status!==200) return authErr('#login-err','auth_err_invalid');
    if(r.data.otpRequired){
      apiPending={mode:'login',contact:contact,password:pass};
      showOtpUI();
      if(r.data.devCode){ const dEl=$('#otp-demo-code'); if(dEl) dEl.textContent=r.data.devCode; const sub=$('#otp-sub'); if(sub) sub.textContent=tf('otp_sub',{c:contact}); }
      startOtpTimer();
      toast(tf('otp_sent',{c:maskContact(contact)}));
      return;
    }
    finishApiLogin(r.data);
    return;
  }
  const u=loadUsers().find(x=>x.contact===contact);
  if(!u||u.pass!==hashPassword(contact,pass)) return authErr('#login-err','auth_err_invalid');
  const pe=$('#li-pass'); if(pe) pe.value='';
  if(isPhoneContact(contact)){
    sendOtp('login',{contact:contact,userId:u.id});
    return;
  }
  setSession(u);
  toast(tf('auth_welcome',{n:String(u.name||'').split(' ')[0]}));
}
let statsLogoutTimer=null;
function statsLogout(btn){
  if(!btn) return;
  const sp=btn.querySelector('span');
  if(btn.dataset.armed==='1'){
    if(statsLogoutTimer){ clearTimeout(statsLogoutTimer); statsLogoutTimer=null; }
    logoutUser();
    return;
  }
  btn.dataset.armed='1'; btn.classList.add('armed');
  if(sp) sp.textContent=t('logout_account_q');
  statsLogoutTimer=setTimeout(function(){
    btn.dataset.armed=''; btn.classList.remove('armed');
    if(sp) sp.textContent=t('logout_account');
  },3500);
}
function logoutUser(){
  const wasAdmin=!!(state.currentUser&&state.currentUser.isAdmin);
  if(apiMode){ try{ if(localStorage.getItem('ml_token')) apiPost('/me/data',{data:collectSyncData()}); }catch(e){} }
  clearSession();
  apiPending=null;
  try{ localStorage.removeItem('ml_token'); }catch(e){}
  if(wasAdmin){
    state.isAdmin=false;
    try{ localStorage.removeItem('ml_admin'); }catch(e){}
    updateAdminUI();
  }
  authTab('login');
  toast(t('auth_logged_out'));
}
function restoreSession(){
  let sid=null;
  try{ sid=localStorage.getItem('ml_session'); }catch(e){}
  let legacy=false;
  try{ legacy=localStorage.getItem('ml_admin')==='1'; }catch(e){}
  if(sid==='admin'||(!sid&&legacy)){
    state.isAdmin=true;
    state.currentUser={id:'admin',name:'Admin',contact:'',isAdmin:true};
    try{ localStorage.setItem('ml_session','admin'); }catch(e){}
  } else if(sid){
    const u=loadUsers().find(x=>x.id===sid);
    if(u) state.currentUser=u;
  }
  updateAuthGate(); updateUserUI(); updateAdminUI();
}

// ---------- PHONE OTP VERIFICATION ----------
let pendingOtp=null;
let otpTimerInt=null;
let otpSentAt=0;
function isPhoneContact(c){ return /^09\d{9}$/.test(c||''); }
function showOtpUI(){
  const b=$('#otp-box'); if(b) b.style.display='flex';
  const tabs=$('#auth-tabs'); if(tabs) tabs.style.display='none';
  const lf=$('#auth-login-form'), sf=$('#auth-signup-form');
  if(lf) lf.style.display='none'; if(sf) sf.style.display='none';
  const al=$('.auth-admin-link'); if(al) al.style.display='none';
  authErr('#otp-err',null);
}
function hideOtpUI(){
  const b=$('#otp-box'); if(b) b.style.display='none';
  const tabs=$('#auth-tabs'); if(tabs) tabs.style.display='';
  const al=$('.auth-admin-link'); if(al) al.style.display='';
  authTab('login');
}
function startOtpTimer(){
  clearInterval(otpTimerInt);
  otpSentAt=Date.now();
  const upd=()=>{
    const btn=$('#otp-resend');
    if(!btn||(!pendingOtp&&!apiPending)){ clearInterval(otpTimerInt); return; }
    const cool=Math.max(0,Math.ceil((30000-(Date.now()-otpSentAt))/1000));
    if(cool>0){ btn.textContent=tf('otp_resend_in',{s:cool}); btn.classList.add('otp-cool'); }
    else { btn.textContent=t('otp_resend'); btn.classList.remove('otp-cool'); }
  };
  upd();
  otpTimerInt=setInterval(upd,500);
}
function sendOtp(mode,data){
  const code=String(Math.floor(100000+Math.random()*900000));
  pendingOtp={mode:mode,contact:data.contact,code:code,exp:Date.now()+120000,attempts:0,name:data.name||'',passHash:data.passHash||'',userId:data.userId||''};
  showOtpUI();
  const demo=$('#otp-demo-code'); if(demo) demo.textContent=code;
  const sub=$('#otp-sub'); if(sub) sub.textContent=tf('otp_sub',{c:data.contact});
  const inp=$('#otp-input');
  if(inp){ inp.value=''; try{ inp.focus(); }catch(e){} }
  startOtpTimer();
  toast(tf('otp_sent',{c:maskContact(data.contact)}));
}
function resendOtp(){
  if(apiMode&&apiPending){
    if(Date.now()-otpSentAt<30000) return;
    (async()=>{
      const p=apiPending;
      let r;
      if(p.mode==='signup') r=await apiPost('/auth/otp/request',{contact:p.contact,purpose:'register'});
      else r=await apiPost('/auth/login',{contact:p.contact,password:p.password});
      if(r.status===200){
        if(r.data.devCode){ const dEl=$('#otp-demo-code'); if(dEl) dEl.textContent=r.data.devCode; }
        startOtpTimer();
        toast(tf('otp_sent',{c:maskContact(p.contact)}));
      }
    })();
    return;
  }
  if(!pendingOtp) return;
  if(Date.now()-otpSentAt<30000) return;
  const p=pendingOtp;
  sendOtp(p.mode,{contact:p.contact,name:p.name,passHash:p.passHash,userId:p.userId});
}
function cancelOtp(){
  pendingOtp=null; apiPending=null;
  clearInterval(otpTimerInt);
  authErr('#otp-err',null);
  hideOtpUI();
}
function verifyOtp(){
  if(apiMode&&apiPending) return verifyOtpApi();
  const v=fieldVal('#otp-input').trim();
  if(!pendingOtp) return;
  if(Date.now()>pendingOtp.exp){
    authErr('#otp-err','otp_expired');
    return;
  }
  if(pendingOtp.attempts>=5){
    authErr('#otp-err','otp_too_many');
    return;
  }
  if(v!==pendingOtp.code){
    pendingOtp.attempts++;
    if(pendingOtp.attempts>=5){
      authErr('#otp-err','otp_too_many');
    } else {
      authErr('#otp-err','otp_wrong');
    }
    return;
  }
  const p=pendingOtp;
  pendingOtp=null; clearInterval(otpTimerInt);
  authErr('#otp-err',null);
  if(p.mode==='signup'){
    const users=loadUsers();
    if(users.some(u=>u.contact===p.contact)){
      hideOtpUI(); authTab('signup'); authErr('#su-err','auth_err_exists');
      return;
    }
    const user={id:'u'+Date.now(),name:p.name,contact:p.contact,pass:p.passHash,createdAt:Date.now()};
    users.push(user); saveUsers(users);
    hideOtpUI();
    setSession(user);
    toast(tf('auth_welcome',{n:String(p.name||'').split(' ')[0]}));
  } else {
    const u=loadUsers().find(x=>x.id===p.userId)||loadUsers().find(x=>x.contact===p.contact);
    hideOtpUI();
    if(u){
      setSession(u);
      toast(tf('auth_welcome',{n:String(u.name||'').split(' ')[0]}));
    }
  }
}

// ---------- ADMIN ----------
const ADMIN_HASHES=['6ec1007bff336260','835ee21f7a1d3810'];
const ADMIN_PASS_DEFAULT='55a321b25ccaa02d';
function fnv1a(str,seed){
  let h=seed>>>0;
  for(let i=0;i<str.length;i++){ h^=str.charCodeAt(i); h=Math.imul(h,16777619); }
  return (h>>>0).toString(16).padStart(8,'0');
}
function adminHash(s){ return fnv1a('ml-admin:'+s,2166136261)+fnv1a('ml-admin:'+s,4242424242); }
function adminPassHash(p){ return fnv1a('ml-adminpass:'+p,2166136261)+fnv1a('ml-adminpass:'+p,4242424242); }
function effectiveAdminPassHash(){ try{ return localStorage.getItem('ml_admin_pass')||ADMIN_PASS_DEFAULT; }catch(e){ return ADMIN_PASS_DEFAULT; } }
function adminPassOk(p){ return !!p&&adminPassHash(p)===effectiveAdminPassHash(); }
function changeAdminPassword(){
  const cur=fieldVal('#ad-cur-pass'), nxt=fieldVal('#ad-new-pass');
  if(!adminPassOk(cur)) return toast(t('admin_pass_wrong'));
  if(!nxt||nxt.length<6) return toast(t('admin_pass_short'));
  try{ localStorage.setItem('ml_admin_pass',adminPassHash(nxt)); }catch(e){}
  const a=$('#ad-cur-pass'), b=$('#ad-new-pass');
  if(a) a.value=''; if(b) b.value='';
  toast(t('admin_pass_changed'));
}
function normalizeAdminInput(v){
  v=String(v||'').trim()
    .replace(/[۰-۹]/g,ch=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(ch))
    .replace(/[٠-٩]/g,ch=>'٠١٢٣٤٥٦٧٨٩'.indexOf(ch));
  if(v.includes('@')) return v.toLowerCase().replace(/\s+/g,'');
  let dg=v.replace(/\D/g,'');
  if(dg.startsWith('98')&&dg.length===12) dg='0'+dg.slice(2);
  return dg;
}
function openAdmin(){
  if(state.isAdmin){ showView('admin'); return; }
  const m=$('#admin-modal'); if(m) m.classList.add('open');
  setTimeout(()=>{ const i=$('#admin-input'); if(i) i.focus(); },80);
}
function adminLogin(){
  const inp=$('#admin-input');
  const contact=normalizeAdminInput(inp?inp.value:'');
  const pass=fieldVal('#admin-pass');
  if(apiMode){
    (async()=>{
      const r=await apiPost('/auth/admin/login',{contact:contact,password:pass});
      if(r.status===200&&r.data.token){
        closeModal('admin-modal');
        if(inp) inp.value='';
        const pp=$('#admin-pass'); if(pp) pp.value='';
        finishApiLogin(r.data);
        showView('admin');
      } else toast(t('admin_denied'));
    })();
    return;
  }
  if(contact&&ADMIN_HASHES.includes(adminHash(contact))&&adminPassOk(pass)){
    state.isAdmin=true;
    try{ localStorage.setItem('ml_admin','1'); }catch(e){}
    closeModal('admin-modal');
    if(inp) inp.value='';
    const pp=$('#admin-pass'); if(pp) pp.value='';
    updateAdminUI();
    setSession({id:'admin',name:'Admin',contact:contact,isAdmin:true});
    toast(t('admin_welcome'));
    showView('admin');
  } else {
    toast(t('admin_denied'));
  }
}
function adminLogout(){
  state.isAdmin=false;
  localStorage.removeItem('ml_admin');
  updateAdminUI();
  if(state.currentUser&&state.currentUser.isAdmin) clearSession();
  showView('home');
  toast(t('admin_logout')+' ✓');
}
function updateAdminUI(){
  const b=$('#admin-badge');
  if(b) b.style.display=state.isAdmin?'inline-flex':'none';
}
function clearLiveCache(){
  try{ localStorage.removeItem('ml_live_data2'); localStorage.removeItem('ml_live_reg'); }catch(e){}
  toast(t('admin_cache_cleared'));
  renderAdmin();
}
function renderAdmin(){
  const box=$('#admin-home'); if(!box) return;
  if(!state.isAdmin){
    box.innerHTML=`<div class="page-head"><div class="eyebrow">${t('admin_nav')}</div><h1>${t('admin_panel_title')}</h1><p>${t('admin_locked')}</p></div>
    <div class="card" style="text-align:center;padding:36px 20px;margin-top:20px"><button class="btn btn-primary" onclick="openAdmin()">${icon('shield','sm')}${t('admin_unlock_btn')}</button></div>`;
    return;
  }
  const tracks=allTracks();
  const top=[...tracks].sort((a,b)=>b.score-a.score)[0];
  const liveAt=(liveData.day&&liveData.day.updatedAt)?liveUpdatedText(liveData.day.updatedAt):'—';
  const liveCount=((liveData.day&&liveData.day.items)||[]).length;
  const stat=(ic,val,label)=>`<div class="admin-stat"><span class="vi">${icon(ic)}</span><b>${val}</b><span>${label}</span></div>`;
  box.innerHTML=`
    <div class="page-head"><div class="eyebrow">${t('admin_nav')}</div><h1>👑 ${t('admin_panel_title')}</h1><p>${t('admin_panel_sub')}</p></div>
    <div class="card admin-id">
      <div class="admin-id-row">${icon('crown')}<div><b>${t('admin_role')}</b><span>${t('admin_panel')}</span></div></div>
      <div class="admin-contact"><span>${icon('phone','sm')} 0910•••4171</span><span>${icon('mail','sm')} amirrez•••@gmail.com</span></div>
    </div>
    <div class="admin-grid" style="margin-top:16px">
      ${stat('note',tracks.length,t('admin_stat_tracks'))}
      ${stat('globe',COUNTRIES.length,t('admin_stat_countries'))}
      ${stat('coffee',VENUES.length,t('admin_stat_venues'))}
      ${stat('heart',state.favorites.length,t('admin_stat_liked'))}
      ${stat('library',state.playlists.length,t('admin_stat_playlists'))}
      ${stat('trend',liveAt+' • '+liveCount,t('admin_stat_live'))}
      ${stat('users',loadUsers().length,t('admin_users_title'))}
    </div>
    <div class="card" style="margin-top:16px"><b>${t('admin_stat_top')}</b><p style="color:var(--muted);margin-top:6px">${top?esc(top.t)+' — '+esc(top.a)+' • '+top.score:''}</p></div>
    <div class="card" style="margin-top:16px">
      <b>${t('admin_users_title')} <span id="admin-users-count">(${loadUsers().length})</span></b>
      <div id="admin-users-list">${adminUsersHTML(loadUsers())}</div>
    </div>
    <div class="card" style="margin-top:16px">
      <b>${t('admin_change_pass')}</b>
      <div class="auth-form" style="margin-top:12px;max-width:420px">
        <input id="ad-cur-pass" type="password" class="auth-input" placeholder="${t('admin_cur_pass')}" autocomplete="current-password">
        <input id="ad-new-pass" type="password" class="auth-input" placeholder="${t('admin_new_pass')}" autocomplete="new-password">
        <button class="btn btn-primary btn-sm" onclick="changeAdminPassword()">${icon('shield','sm')}${t('admin_change_pass')}</button>
      </div>
    </div>
    <div class="admin-actions" style="margin-top:18px">
      <button class="btn btn-primary" onclick="refreshLive(true)">${icon('refresh','sm')}${t('admin_refresh_live')}</button>
      <button class="btn btn-ghost" onclick="clearLiveCache()">${icon('x','sm')}${t('admin_clear_cache')}</button>
      <div class="card" style="margin-top:16px"><h3>${icon('trend','sm')} ${t('src_health')}</h3><p class="np-about">${t('src_health_sub')}</p><button class="btn btn-ghost btn-sm" style="margin-top:10px" onclick="runSourceHealth()">${icon('refresh','sm')} ${t('src_check')}</button><div id="src-health" style="margin-top:12px"></div></div>
      <button class="btn btn-ghost" onclick="adminLogout()" style="margin-inline-start:auto">${icon('logout','sm')}${t('admin_logout')}</button>
    </div>`;
  if(apiMode){
    apiGet('/admin/users').then(r=>{
      if(r.status===200&&r.data.users){
        const el=$('#admin-users-list'); if(el) el.innerHTML=adminUsersHTML(r.data.users);
        const cnt=$('#admin-users-count'); if(cnt) cnt.textContent='('+r.data.users.length+')';
      }
    }).catch(()=>{});
  }
}

// ---------- LIVE SEARCH (real Apple Music catalog via iTunes Search API) ----------
let searchToken=0;
let searchDebT=null;
function itSearchTrack(r,rank){
  const key='live:it:'+r.trackId;
  const cover=String(r.artworkUrl100||'').replace('100x100bb','300x300bb');
  const sec=Math.round((r.trackTimeMillis||0)/1000);
  const yr=String(r.releaseDate||'').slice(0,4);
  const tr={t:r.trackName||'',a:r.artistName||'',al:r.collectionName||'',y:yr,d:fmtTime(sec),p:'',s:liveScores(rank),story:'',_live:true,_src:'Apple Music',_cover:cover,_preview:r.previewUrl||'',_dur:sec,_year:yr,_rank:rank,_genre:r.primaryGenreName||'',_artistId:r.artistId||0};
  registerLive(key,tr);
  return {key:key,tr:tr,rank:rank};
}
async function fetchItunesSearch(q,limit){
  const j=await fetchJSON('https://itunes.apple.com/search?term='+encodeURIComponent(q)+'&entity=song&limit='+(limit||30)+'&country=us');
  return ((j&&j.results)||[]).filter(r=>r.trackId&&(r.kind==='song'||r.wrapperType==='track'));
}
function catalogNormPair(x){ return normKeyStr(x.t)+'|'+normKeyStr(x.a); }
async function liveSearchDropdown(q,tk){
  let items=[];
  try{
    const res=await fetchItunesSearch(q,6);
    items=res.map((r,i)=>itSearchTrack(r,i+1));
  }catch(e){ return; }
  if(tk!==searchToken) return;
  const box=$('#search-results');
  if(!box||!box.classList.contains('open')) return;
  const inp=$('#global-search');
  if(inp&&inp.value.trim().toLowerCase()!==q.toLowerCase()) return;
  const ql=q.toLowerCase();
  const catSet=new Set(allTracks().filter(x=>x.t.toLowerCase().includes(ql)||x.a.toLowerCase().includes(ql)).map(catalogNormPair));
  items=items.filter(it=>!catSet.has(normKeyStr(it.tr.t)+'|'+normKeyStr(it.tr.a)));
  if(!items.length) return;
  if(box.children.length===1&&box.querySelector('.sr-item')&&!box.querySelector('.sr-item b')) box.innerHTML='';
  let html=`<div class="sr-head">${icon('globe','sm')} ${t('live_results')} · Apple Music</div>`;
  items.forEach(it=>{
    html+=`<div class="sr-item" onclick="playKey('${enc(it.key)}');document.getElementById('search-results').classList.remove('open')">${artHTML(it.key,{t:it.tr,c:null})}<div><b>${esc(it.tr.t)}</b><small>${esc(it.tr.a)} • Apple Music</small></div></div>`;
  });
  const seenA={}; const arts=[];
  items.forEach(it=>{
    const nm=it.tr.a;
    if(nm&&!seenA[nm.toLowerCase()]){ seenA[nm.toLowerCase()]=1; arts.push(it); }
  });
  arts.slice(0,2).forEach(it=>{
    html+=`<div class="sr-item" onclick="openLiveArtist('${enc(it.tr.a)}',${Number(it.tr._artistId)||0});document.getElementById('search-results').classList.remove('open')">${avatarHTML(it.tr.a)}<div><b>${esc(it.tr.a)}</b><small>${state.lang==='fa'?'هنرمند':'Artist'} • Apple Music</small></div></div>`;
  });
  box.innerHTML+=html;
  bindArts(box);
}
function submitSearch(){
  const inp=$('#global-search');
  const qv=inp?inp.value.trim():'';
  if(!qv) return;
  const box=$('#search-results'); if(box) box.classList.remove('open');
  searchToken++;
  clearTimeout(searchDebT);
  const q=qv.toLowerCase();
  const tracks=allTracks().filter(x=>x.t.toLowerCase().includes(q)||x.a.toLowerCase().includes(q)||x.country.genres.some(g=>g.toLowerCase().includes(q)));
  openResults(qv,tracks.length+' '+t('songs'),tracks,'search');
  liveSearchPage(qv);
}
async function liveSearchPage(q){
  const tk=++searchToken;
  let items=[];
  try{
    const res=await fetchItunesSearch(q,30);
    items=res.map((r,i)=>itSearchTrack(r,i+1));
  }catch(e){ return; }
  if(tk!==searchToken||state.view!=='results') return;
  const catSet=new Set(allTracks().map(catalogNormPair));
  const news=items.filter(it=>!catSet.has(normKeyStr(it.tr.t)+'|'+normKeyStr(it.tr.a)));
  const sec=$('#results-live');
  if(!sec||!news.length) return;
  state.contexts['search']=(state.contexts['search']||[]).concat(news.map(i=>i.key));
  sec.innerHTML=`<h2 class="live-section-title">${icon('globe','sm')} ${t('live_results')} — Apple Music</h2><div class="track-list">${news.map(it=>liveRow(it,{ctx:'search'})).join('')}</div>`;
  bindArts(sec);
}
function openLiveArtist(encName,artistId){
  const req={name:dec(encName||''),id:Number(artistId)||0};
  state.artistReq=req;
  const box=$('#search-results'); if(box) box.classList.remove('open');
  showView('artist');
}
function renderArtistPage(){
  const box=$('#artist-detail'); if(!box) return;
  const req=state.artistReq;
  if(!req||!req.name){ box.innerHTML=`<div class="empty">${t('search_none')}</div>`; return; }
  const nk=normKeyStr(req.name);
  const cat=allTracks().filter(x=>{ const ak=normKeyStr(x.a); return ak && (ak===nk || ak.includes(nk) || nk.includes(ak)); });
  const paint=(liveItems)=>{
    const live=Array.isArray(liveItems)?liveItems:[];
    const seen=new Set(cat.map(x=>normKeyStr(x.t+' '+x.a)));
    const liveFresh=live.filter(i=>!seen.has(normKeyStr(i.tr.t+' '+i.tr.a)));
    state.contexts['artist']=[...cat.map(x=>keyOf(x.country.id,x.t)), ...liveFresh.map(i=>i.key)];
    const firstLive=liveFresh[0], firstCat=cat[0];
    const total=cat.length+liveFresh.length;
    if(!total){ box.innerHTML=`<div class="page-head"><div class="eyebrow">Apple Music</div><h1>${esc(req.name)}</h1></div><div class="empty">${t('search_none')}</div>`; return; }
    const heroKey=firstLive?firstLive.key:keyOf(firstCat.country.id,firstCat.t);
    const heroTr=firstLive?firstLive.tr:{t:firstCat.t,a:firstCat.a};
    const genre=(firstLive&&firstLive.tr._genre)||(firstCat&&firstCat.country.genres&&firstCat.country.genres[0]?genreName(firstCat.country.genres[0]):'');
    box.innerHTML=`
      <button class="see-all" onclick="goBack()"><svg class="ic sm flip"><use href="#i-chev-l"/></svg><span>${t('back')}</span></button>
      <div class="artist-hero card">
        <div class="artist-hero-art">${artHTML(heroKey,{t:heroTr,c:firstCat?firstCat.country:null})}</div>
        <div class="artist-hero-meta"><div class="eyebrow">${esc(genre)}</div><h1>${esc(req.name)}</h1><p>${total} ${t('songs')}</p>
        <button class="btn btn-primary" onclick="playKey('${enc(heroKey)}','artist')">${icon('play','sm')}${t('play_all')}</button></div>
      </div>
      <div class="track-list" style="margin-top:18px">${cat.map(x=>rowFor(x)).join('')}${liveFresh.map(it=>liveRow(it,{ctx:'artist'})).join('')}</div>`;
    bindArts(box);
  };
  paint(null);
  (async()=>{
    let live=[];
    try{
      let res=[];
      if(req.id){
        const j=await fetchJSON('https://itunes.apple.com/lookup?id='+req.id+'&entity=song');
        const all=(j&&j.results)||[];
        res=all.filter(r=>r.trackId&&r.kind==='song');
      } else {
        const all=await fetchItunesSearch(req.name,30);
        const nk2=normKeyStr(req.name);
        res=all.filter(r=>normKeyStr(r.artistName).includes(nk2)||nk2.includes(normKeyStr(r.artistName)));
      }
      live=res.slice(0,25).map((r,i)=>itSearchTrack(r,i+1));
    }catch(e){ live=[]; }
    if(state.artistReq!==req) return;
    paint(live);
  })();
}

// ---------- MY STATS (listening analytics) ----------
function loadStats(){
  try{
    const s=JSON.parse(localStorage.getItem('ml_stats')||'{}');
    state.plays=s.plays||{}; state.listenSec=s.listenSec||0;
  }catch(e){ state.plays={}; state.listenSec=0; }
}
function saveStats(){
  try{ localStorage.setItem('ml_stats',JSON.stringify({plays:state.plays,listenSec:state.listenSec})); }catch(e){}
  queueDataSync();
}
function bumpListen(){
  const now=Date.now();
  if(now-(state._lastListenTs||0)>=950){
    state._lastListenTs=now;
    state.listenSec=(state.listenSec||0)+1;
    if(state.listenSec%10===0) saveStats();
  }
}
function fmtListen(sec){
  sec=Math.max(0,Math.floor(sec||0));
  const m=Math.floor(sec/60), h=Math.floor(m/60);
  if(h>0) return h+':'+String(m%60).padStart(2,'0');
  return m+'m';
}
function renderStats(){
  const box=$('#stats-home'); if(!box) return;
  const plays=state.plays||{};
  const entries=Object.entries(plays).sort((a,b)=>b[1]-a[1]);
  const totalPlays=entries.reduce((a,e)=>a+e[1],0);
  const byArtist={}, byCountry={};
  entries.forEach(([k,n])=>{
    const g=getByKey(k); if(!g) return;
    byArtist[g.t.a]=(byArtist[g.t.a]||0)+n;
    if(g.c) byCountry[g.c.id]=(byCountry[g.c.id]||0)+n;
  });
  const topArtist=Object.entries(byArtist).sort((a,b)=>b[1]-a[1])[0];
  const topCountryId=Object.entries(byCountry).sort((a,b)=>b[1]-a[1])[0];
  const topCountry=topCountryId?COUNTRIES.find(c=>c.id===topCountryId[0]):null;
  const topG=entries.length?getByKey(entries[0][0]):null;
  const stat=(ic,val,label)=>`<div class="admin-stat"><span class="vi">${icon(ic)}</span><b>${val}</b><span>${label}</span></div>`;
  box.innerHTML=`
    <div class="page-head"><div class="eyebrow">${t('stats_eyebrow')}</div><h1>📊 ${t('stats_title')}</h1><p>${t('stats_sub')}</p></div>
    <div class="stats-wrap-card">
      <div class="stats-wrap-head">${icon('trend','xl')}<div><b>${t('stats_wrap')}</b><span>${topG?esc(topG.t.t)+' • '+esc(topG.t.a):t('np_empty')}</span></div></div>
      <button class="btn btn-primary btn-sm" onclick="shareStats()">${icon('share','sm')}${t('share_stats')}</button>
    </div>
    <div class="admin-grid" style="margin-top:16px">
      ${stat('clock',fmtListen(state.listenSec||0),t('stats_minutes'))}
      ${stat('play',totalPlays,t('stats_plays'))}
      ${stat('heart',(state.favorites||[]).length,t('admin_stat_liked'))}
      ${stat('globe',topCountry?esc(topCountry.flag+' '+cName(topCountry)):'—',t('stats_top_country'))}
      ${stat('mic',topArtist?esc(topArtist[0]):'—',t('stats_top_artist'))}
      ${stat('trophy',state.xp+' XP',t('stats_xp'))}
    </div>
    ${entries.length?`<h2 class="live-section-title">${t('stats_top_tracks')}</h2><div class="track-list">${rowsForKeys(entries.slice(0,8).map(e=>e[0]))}</div>`:''}
    ${(state.history||[]).length?`<h2 class="live-section-title">${t('tab_recent')}</h2><div class="track-list">${rowsForKeys(state.history.slice(0,5))}</div>`:''}`;
}

// ---------- SHARE ----------
async function shareAny(title,text){
  try{
    if(navigator.share){ await navigator.share({title:title,text:text,url:location.href}); return; }
  }catch(e){ return; }
  try{ await navigator.clipboard.writeText(text+'\n'+location.href); toast(t('share_copied')); }
  catch(e){ toast(t('share_copied')); }
}
function shareTrack(encodedKey){
  const g=getByKey(dec(encodedKey)); if(!g) return;
  shareAny(g.t.t+' — '+g.t.a,'🎵 '+g.t.t+' — '+g.t.a+' | MusicLand');
}
function sharePlaylist(id){
  const pl=(state.playlists||[]).find(p=>p.id===id); if(!pl) return;
  const names=pl.tracks.slice(0,5).map(k=>{ const g=getByKey(k); return g?g.t.t+' — '+g.t.a:null; }).filter(Boolean).join('\n');
  shareAny(pl.name,'🎵 '+pl.name+'\n'+names);
}
function shareStats(){
  const plays=Object.values(state.plays||{}).reduce((a,b)=>a+b,0);
  shareAny('MusicLand',tf('stats_share_text',{m:fmtListen(state.listenSec||0),n:plays}));
}

// ---------- RADIO + VENUE PLAYLIST SAVE ----------
function startRadio(kind,id){
  let keys=[], label='';
  if(kind==='country'){
    const c=COUNTRIES.find(x=>x.id===id); if(!c) return;
    keys=c.tracks.map(x=>keyOf(c.id,x.t)); label=cName(c);
  } else if(kind==='venue'){
    const v=getVenue(id); if(!v) return;
    keys=applyVenueFilters(v).map(i=>i.key); label=venueName(v);
  } else if(kind==='mood'){
    const m=VENUE_MOODS.find(x=>x.id===id);
    keys=allTracks().filter(x=>!m||!m.test||m.test(x.country.dna)).map(x=>keyOf(x.country.id,x.t));
    label=t('vm_'+id);
  }
  if(!keys.length) return;
  state.contexts['radio']=[...keys];
  if(!state.shuffle){ state.shuffle=true; syncShuffleBtn(); }
  if(state.repeat!=='all'){ state.repeat='all'; syncRepeatBtn(); }
  const first=keys[Math.floor(Math.random()*keys.length)];
  playKey(enc(first),'radio');
  toast(tf('radio_toast',{n:label}));
}
function saveVenuePlaylist(){
  const v=getVenue(state.venueId); if(!v) return;
  const items=applyVenueFilters(v);
  if(!items.length){ toast(t('venue_empty')); return; }
  const pl={id:'pl'+Date.now(),name:venueName(v)+' • MusicLand',icon:'♪',tracks:items.map(i=>i.key)};
  state.playlists.unshift(pl); save(); renderSidePlaylists();
  toast(tf('venue_pl_saved',{n:pl.name}));
}

// ---------- QUIZ: GUESS THE SONG ----------
let quiz=null;
const quizAudio=(typeof Audio!=='undefined')?new Audio():null;
async function quizEnsurePreview(key){
  enqueueMedia(key);
  for(let i=0;i<40;i++){
    const m=mediaCache[key];
    if(m&&m.done) return m.preview||null;
    await new Promise(r=>setTimeout(r,100));
  }
  return (mediaCache[key]&&mediaCache[key].preview)||null;
}
function quizMetaHTML(){
  return `<span>${t('quiz_question')} ${quiz.round}/${quiz.total}</span><span>⭐ ${quiz.score}</span><span>🔥 ${quiz.streak}</span><span>🏆 ${Math.max(quiz.best||0,quiz.score)}</span>`;
}
function renderQuiz(){
  const box=$('#quiz-home'); if(!box) return;
  if(!quiz){
    box.innerHTML=`<div class="page-head"><div class="eyebrow">${t('quiz_eyebrow')}</div><h1>🎮 ${t('quiz_title')}</h1><p>${t('quiz_sub')}</p></div>
    <div class="card quiz-card">
      <div style="font-size:52px;line-height:1">🎮</div>
      <p class="quiz-listen">${t('quiz_best')}: 🏆 ${state.quizBest||0}</p>
      <button class="btn btn-primary" onclick="startQuiz()">${icon('play','sm')}${t('quiz_start')}</button>
    </div>`;
    return;
  }
  box.innerHTML=`
    <div class="page-head"><div class="eyebrow">${t('quiz_eyebrow')}</div><h1>🎮 ${t('quiz_title')}</h1><p>${t('quiz_sub')}</p></div>
    <div class="quiz-meta">${quizMetaHTML()}</div>
    <div class="card quiz-card">
      <button class="quiz-playbtn" onclick="quizPlayPreview()" aria-label="Play preview">${icon('play','xl')}</button>
      <p class="quiz-listen">${t('quiz_listen')}</p>
      <div class="quiz-options">${quiz.options.map(o=>`<button class="quiz-opt" data-qt="${esc(o.t)}" data-cid="${o.country.id}" onclick="quizAnswer('${enc(o.country.id)}','${enc(o.t)}',this)">${esc(o.t)}<small>${esc(o.a)}</small></button>`).join('')}</div>
      <div id="quiz-feedback" class="quiz-feedback"></div>
      <button id="quiz-next" class="btn btn-primary" style="display:none" onclick="nextQuizRound()">${t('quiz_next')}</button>
    </div>`;
}
async function startQuiz(){
  showView('quiz');
  quiz={score:0,streak:0,best:state.quizBest||0,round:0,total:10,current:null,options:[],locked:false};
  renderQuiz();
  await nextQuizRound();
}
async function nextQuizRound(){
  if(!quiz) return;
  if(quiz.round>=quiz.total){ renderQuizEnd(); return; }
  quiz.round++; quiz.locked=false; quiz.current=null;
  const box=$('#quiz-home');
  if(box) box.innerHTML=`<div class="page-head"><h1>🎮 ${t('quiz_title')}</h1><p>${t('quiz_loading')}</p></div>`;
  const tracks=allTracks();
  let tries=0;
  while(tries<12){
    tries++;
    const x=tracks[Math.floor(Math.random()*tracks.length)];
    const key=keyOf(x.country.id,x.t);
    const pv=await quizEnsurePreview(key);
    if(pv){ quiz.current={key:key,x:x,preview:pv}; break; }
  }
  if(!quiz||!quiz.current){ renderQuizEnd(); return; }
  const pool=tracks.filter(y=>y.t!==quiz.current.x.t).sort(()=>Math.random()-0.5).slice(0,3);
  quiz.options=[quiz.current.x,...pool].sort(()=>Math.random()-0.5);
  renderQuiz();
  quizPlayPreview();
}
function quizPlayPreview(){
  if(!quizAudio||!quiz||!quiz.current) return;
  try{ quizAudio.src=quiz.current.preview; quizAudio.currentTime=0; const p=quizAudio.play(); if(p&&p.catch)p.catch(()=>{}); }catch(e){}
}
function quizAnswer(cid,encTitle,btn){
  if(!quiz||quiz.locked||!quiz.current) return;
  quiz.locked=true;
  try{ if(quizAudio) quizAudio.pause(); }catch(e){}
  const title=dec(encTitle);
  const ok=(cid===quiz.current.x.country.id&&title===quiz.current.x.t);
  $$('.quiz-opt').forEach(b=>{
    if(b.getAttribute('data-qt')===quiz.current.x.t&&b.getAttribute('data-cid')===quiz.current.x.country.id) b.classList.add('correct');
    else if(b===btn) b.classList.add('wrong');
  });
  const fb=$('#quiz-feedback');
  if(ok){
    quiz.streak++;
    const pts=10+(quiz.streak-1)*2;
    quiz.score+=pts;
    addXP(15);
    if(fb) fb.textContent=t('quiz_correct')+' +'+pts;
  } else {
    quiz.streak=0;
    if(fb) fb.textContent=tf('quiz_wrong',{t:quiz.current.x.t});
  }
  if(quiz.score>(state.quizBest||0)){
    state.quizBest=quiz.score;
    try{ localStorage.setItem('ml_quiz_best',String(state.quizBest)); }catch(e){}
  }
  const meta=$('.quiz-meta'); if(meta) meta.innerHTML=quizMetaHTML();
  const nb=$('#quiz-next'); if(nb) nb.style.display='';
}
function renderQuizEnd(){
  const box=$('#quiz-home'); if(!box||!quiz) return;
  try{ if(quizAudio) quizAudio.pause(); }catch(e){}
  box.innerHTML=`<div class="page-head"><div class="eyebrow">${t('quiz_eyebrow')}</div><h1>🏁 ${t('quiz_end')}</h1></div>
  <div class="card quiz-card">
    <div style="font-size:46px;font-weight:800">⭐ ${quiz.score}</div>
    <p class="quiz-listen">${t('quiz_best')}: 🏆 ${state.quizBest||0}</p>
    <button class="btn btn-primary" onclick="startQuiz()">${icon('refresh','sm')}${t('quiz_again')}</button>
    <button class="btn btn-ghost" onclick="showView('home')">${t('nav_home')}</button>
  </div>`;
}

// ---------- ADMIN: USER MANAGEMENT ----------
function deleteUser(id){
  if(apiMode){
    (async()=>{
      try{ await apiFetch('/admin/users/'+encodeURIComponent(id),{method:'DELETE',headers:authHeaders()}); }catch(e){}
      toast(t('admin_user_deleted'));
      renderAdmin();
    })();
    return;
  }
  saveUsers(loadUsers().filter(u=>u.id!==id));
  if(state.currentUser&&state.currentUser.id===id) clearSession();
  toast(t('admin_user_deleted'));
  renderAdmin();
}

// ---------- THEMES ----------
function setTheme(name){
  if(name&&name!=='default') document.documentElement.dataset.theme=name;
  else delete document.documentElement.dataset.theme;
  try{ localStorage.setItem('ml_theme',name||'default'); }catch(e){}
  $$('.theme-dot').forEach(d=>d.classList.toggle('active',d.dataset.theme===name));
}
function applySavedTheme(){
  let n='default';
  try{ n=localStorage.getItem('ml_theme')||'default'; }catch(e){}
  setTheme(n);
}

// ---------- INIT ----------
state.contexts={};
restoreSession();
loadStats();
apiInit();
applySavedTheme();
applyI18n();
const SHELL_VER='55';
try{ const svEl=document.getElementById('side-ver'); if(svEl) svEl.textContent='MusicLand v'+SHELL_VER; }catch(e){}
// ---------- shell self-heal: stale SW cache from an older shell must never pin the app ----------
function mlShellHeal(){
  try{
    const prev=localStorage.getItem('ml_shell_ver');
    if(prev===SHELL_VER) return;
    try{ localStorage.setItem('ml_shell_ver', SHELL_VER); }catch(e){}
    if(!prev) return; // first install: nothing stale yet
    const guard='ml_heal_'+SHELL_VER;
    if(sessionStorage.getItem(guard)) return;
    sessionStorage.setItem(guard,'1');
    (async function(){
      try{ if(window.caches){ const ks=await caches.keys(); await Promise.all(ks.map(function(k){ return caches.delete(k); })); } }catch(e){}
      try{ if(navigator.serviceWorker&&navigator.serviceWorker.getRegistrations){ const rs=await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map(function(r){ return r.unregister(); })); } }catch(e){}
      try{ location.reload(); }catch(e){}
    })();
  }catch(e){}
}
mlShellHeal();
if('serviceWorker' in navigator){
  try{
    navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(function(r){ r.update().catch(function(){}); }).catch(function(){});
    let swRefreshing=false;
    navigator.serviceWorker.addEventListener('controllerchange',function(){
      if(swRefreshing) return; swRefreshing=true;
      try{ if(!sessionStorage.getItem('ml_sw_reloaded')){ sessionStorage.setItem('ml_sw_reloaded','1'); location.reload(); } }catch(e){}
    });
    try{
      fetch('sw.js',{cache:'no-store'}).then(function(r){ return r.text(); }).then(function(txt){
        const m=txt.match(/ml-shell-v(\d+)/);
        if(m && m[1]!==SHELL_VER && !sessionStorage.getItem('ml_shell_healed')){
          sessionStorage.setItem('ml_shell_healed','1');
          const done=function(){ location.reload(); };
          if(window.caches){ caches.keys().then(function(ks){ return Promise.all(ks.map(function(k){ return caches.delete(k); })); }).then(done).catch(done); }
          else done();
        }
      }).catch(function(){});
    }catch(e){}
  }catch(e){}
}
renderHome(); renderBrowse(); renderCountries(); renderSidePlaylists(); renderPassport(); renderLibrary(); renderFusion();
syncShuffleBtn(); syncRepeatBtn(); updatePlayerUI();
ensureLive();
showView('home');
bindArts();
;
syncShuffleBtn(); syncRepeatBtn(); updatePlayerUI();
showView('home');
bindArts();
