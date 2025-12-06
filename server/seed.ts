import { db } from "./db";
import { members, events, attendance, tasks, videos, comments, folders, files } from "@shared/schema";

async function seed() {
  console.log("🌱 Starting database seed...");

  try {
    console.log("📝 Creating members...");
    const [jimin, minji, sarah, junho, yuna] = await db.insert(members).values([
      { name: "지민", isLeader: true, avatar: "👑" },
      { name: "민지", isLeader: false, avatar: "🎵" },
      { name: "Sarah", isLeader: false, avatar: "💃" },
      { name: "준호", isLeader: false, avatar: "🕺" },
      { name: "유나", isLeader: false, avatar: "✨" },
    ]).returning();

    console.log("📅 Creating events...");
    const [practice1, practice2, performance] = await db.insert(events).values([
      {
        title: "정기 연습",
        date: new Date("2024-12-10"),
        startTime: "19:00",
        endTime: "22:00",
        location: "연습실 B",
        type: "practice",
      },
      {
        title: "전체 리허설",
        date: new Date("2024-12-15"),
        startTime: "14:00",
        endTime: "18:00",
        location: "대극장",
        type: "practice",
      },
      {
        title: "겨울 공연",
        date: new Date("2024-12-20"),
        startTime: "19:30",
        endTime: "21:30",
        location: "아트센터",
        type: "event",
      },
      {
        title: "월례 회의",
        date: new Date("2024-12-08"),
        startTime: "18:00",
        endTime: "19:00",
        location: "카페",
        type: "meeting",
      },
    ]).returning();

    console.log("✅ Creating attendance records...");
    await db.insert(attendance).values([
      { eventId: practice1.id, memberId: jimin.id, status: "present", arrivalTime: "18:55" },
      { eventId: practice1.id, memberId: minji.id, status: "present", arrivalTime: "19:00" },
      { eventId: practice1.id, memberId: sarah.id, status: "late", arrivalTime: "19:15" },
      { eventId: practice1.id, memberId: junho.id, status: "present", arrivalTime: "18:50" },
      { eventId: practice1.id, memberId: yuna.id, status: "absent", arrivalTime: null },
    ]);

    console.log("📋 Creating tasks...");
    await db.insert(tasks).values([
      {
        text: "의상 사이즈 취합하기",
        category: "Costume",
        completed: false,
        assigneeId: jimin.id,
        assigneeName: null,
        dueDate: new Date("2024-12-12"),
      },
      {
        text: "음원 믹싱 파일 업로드",
        category: "Music",
        completed: true,
        assigneeId: minji.id,
        assigneeName: null,
        dueDate: new Date("2024-12-05"),
      },
      {
        text: "연습실 대관 예약 (12/10)",
        category: "Space",
        completed: false,
        assigneeId: null,
        assigneeName: "ALL",
        dueDate: new Date("2024-12-09"),
      },
      {
        text: "인트로 대형 수정안 공유",
        category: "Choreo",
        completed: false,
        assigneeId: sarah.id,
        assigneeName: null,
        dueDate: new Date("2024-12-11"),
      },
      {
        text: "회비 입금 확인",
        category: "Finance",
        completed: true,
        assigneeId: null,
        assigneeName: "총무",
        dueDate: new Date("2024-12-01"),
      },
      {
        text: "홍보 포스터 디자인",
        category: "Marketing",
        completed: false,
        assigneeId: yuna.id,
        assigneeName: null,
        dueDate: new Date("2024-12-13"),
      },
    ]);

    console.log("🎥 Creating videos...");
    const [video1, video2, video3] = await db.insert(videos).values([
      {
        title: "Intro Choreography V3",
        description: "인트로 안무 최종 버전입니다. 대형 변경 확인 부탁드려요!",
        thumbnail: "🎬",
        videoUrl: "https://example.com/video1.mp4",
        authorId: sarah.id,
        version: "v3.0",
        views: 0,
      },
      {
        title: "Full Run-through Practice",
        description: "지난주 전체 연습 영상이에요. 피드백 환영합니다~",
        thumbnail: "📹",
        videoUrl: "https://example.com/video2.mp4",
        authorId: jimin.id,
        version: "v1.0",
        views: 0,
      },
      {
        title: "Bridge Section Tutorial",
        description: "브릿지 파트 스텝 디테일 영상입니다",
        thumbnail: "🎞️",
        videoUrl: "https://example.com/video3.mp4",
        authorId: junho.id,
        version: "v2.1",
        views: 0,
      },
    ]).returning();

    console.log("💬 Creating comments...");
    await db.insert(comments).values([
      {
        videoId: video1.id,
        authorId: jimin.id,
        text: "대형 전환이 훨씬 자연스러워졌어요! 좋습니다 👍",
      },
      {
        videoId: video1.id,
        authorId: minji.id,
        text: "포지션 확인했습니다~ 내일 연습 때 맞춰볼게요",
      },
      {
        videoId: video2.id,
        authorId: sarah.id,
        text: "에너지가 좋네요! 다음엔 표정도 신경쓰면 완벽할 것 같아요",
      },
      {
        videoId: video3.id,
        authorId: yuna.id,
        text: "디테일 설명 너무 좋아요. 덕분에 이해했습니다!",
      },
    ]);

    console.log("📁 Creating folders...");
    const [musicFolder, costumeFolder, choreoFolder] = await db.insert(folders).values([
      { name: "음원 파일", icon: "🎵" },
      { name: "의상 자료", icon: "👗" },
      { name: "안무 영상", icon: "💃" },
    ]).returning();

    console.log("📄 Creating files...");
    await db.insert(files).values([
      {
        name: "Final_Mix_v3.mp3",
        size: "4.2 MB",
        type: "audio",
        folderId: musicFolder.id,
        url: "https://example.com/files/audio1.mp3",
      },
      {
        name: "Instrumental.mp3",
        size: "3.8 MB",
        type: "audio",
        folderId: musicFolder.id,
        url: "https://example.com/files/audio2.mp3",
      },
      {
        name: "Costume_Reference.jpg",
        size: "2.1 MB",
        type: "image",
        folderId: costumeFolder.id,
        url: "https://example.com/files/img1.jpg",
      },
      {
        name: "Size_Chart.pdf",
        size: "856 KB",
        type: "document",
        folderId: costumeFolder.id,
        url: "https://example.com/files/doc1.pdf",
      },
      {
        name: "Formation_Diagram.pdf",
        size: "1.5 MB",
        type: "document",
        folderId: choreoFolder.id,
        url: "https://example.com/files/doc2.pdf",
      },
      {
        name: "Practice_Recording.mp4",
        size: "45.3 MB",
        type: "video",
        folderId: choreoFolder.id,
        url: "https://example.com/files/video1.mp4",
      },
    ]);

    console.log("✅ Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seed();
