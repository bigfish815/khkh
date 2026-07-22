export interface TopicSeed {
  category: string;
  title: string;
  prompt: string;
  minGrade: number;
  maxGrade: number;
}

export const TOPICS: TopicSeed[] = [
  // 일기 / 경험 글쓰기 (전 학년)
  { category: "일기", title: "오늘 있었던 일", prompt: "오늘 하루 있었던 일 중에서 가장 기억에 남는 일을 자세히 써 보세요.", minGrade: 1, maxGrade: 6 },
  { category: "일기", title: "제일 신났던 순간", prompt: "최근에 가장 신나고 즐거웠던 순간을 떠올려서, 무슨 일이 있었는지 자세히 써 보세요.", minGrade: 1, maxGrade: 3 },
  { category: "일기", title: "속상했던 일", prompt: "최근에 속상하거나 화가 났던 일을 쓰고, 그때 어떤 마음이 들었는지 써 보세요.", minGrade: 2, maxGrade: 6 },
  { category: "일기", title: "우리 가족 이야기", prompt: "가족과 함께한 일 중 기억에 남는 순간을 하나 골라 자세히 써 보세요.", minGrade: 1, maxGrade: 4 },
  { category: "일기", title: "방학 계획 세우기", prompt: "이번 방학에 하고 싶은 일을 세 가지 정해서, 왜 하고 싶은지와 함께 써 보세요.", minGrade: 2, maxGrade: 6 },

  // 상상 글쓰기 (전 학년, 저학년 비중 ↑)
  { category: "상상글쓰기", title: "내가 만약 동물이 된다면", prompt: "내가 좋아하는 동물이 된다면 하루를 어떻게 보낼지 상상해서 써 보세요.", minGrade: 1, maxGrade: 3 },
  { category: "상상글쓰기", title: "하늘을 나는 신발", prompt: "하늘을 날 수 있는 신발을 신게 된다면 어디로 가서 무엇을 할지 상상해서 써 보세요.", minGrade: 1, maxGrade: 3 },
  { category: "상상글쓰기", title: "타임머신을 타고", prompt: "타임머신을 타고 과거나 미래로 간다면 언제로 가고 싶은지, 가서 무엇을 하고 싶은지 써 보세요.", minGrade: 3, maxGrade: 6 },
  { category: "상상글쓰기", title: "말하는 물건", prompt: "내 방에 있는 물건 하나가 갑자기 말을 하게 된다면 어떤 이야기를 나눌지 상상해서 써 보세요.", minGrade: 2, maxGrade: 4 },
  { category: "상상글쓰기", title: "투명 인간이 된다면", prompt: "하루 동안 투명 인간이 된다면 무엇을 하고 싶은지, 그 이유와 함께 써 보세요.", minGrade: 3, maxGrade: 6 },
  { category: "상상글쓰기", title: "나만의 나라 만들기", prompt: "내가 왕이나 대통령이 되어 나만의 나라를 만든다면 어떤 나라를 만들고 싶은지 써 보세요.", minGrade: 4, maxGrade: 6 },

  // 관찰 / 설명문
  { category: "설명문", title: "내가 좋아하는 동물 소개", prompt: "내가 가장 좋아하는 동물을 하나 골라 생김새와 특징을 자세히 설명해 보세요.", minGrade: 1, maxGrade: 4 },
  { category: "설명문", title: "우리 반 소개하기", prompt: "우리 반의 특징과 좋은 점을 다른 학교 친구에게 소개하는 글을 써 보세요.", minGrade: 2, maxGrade: 5 },
  { category: "설명문", title: "좋아하는 놀이 설명하기", prompt: "내가 좋아하는 놀이나 게임의 규칙을 처음 하는 친구도 이해할 수 있게 설명해 보세요.", minGrade: 2, maxGrade: 5 },
  { category: "설명문", title: "계절의 변화 관찰하기", prompt: "지금 계절에 볼 수 있는 자연의 모습을 관찰하고, 무엇이 달라졌는지 자세히 써 보세요.", minGrade: 3, maxGrade: 6 },
  { category: "설명문", title: "우리 동네 소개하기", prompt: "내가 사는 동네의 좋은 점과 자랑거리를 소개하는 글을 써 보세요.", minGrade: 3, maxGrade: 6 },

  // 독서 감상문
  { category: "독서감상문", title: "최근에 읽은 책 소개", prompt: "최근에 읽은 책 중 한 권을 골라 줄거리와 느낀 점을 써 보세요.", minGrade: 2, maxGrade: 6 },
  { category: "독서감상문", title: "주인공에게 편지 쓰기", prompt: "내가 읽은 이야기의 주인공에게 하고 싶은 말을 편지 형식으로 써 보세요.", minGrade: 3, maxGrade: 6 },
  { category: "독서감상문", title: "이야기의 결말 바꾸기", prompt: "내가 읽은 이야기의 결말을 다르게 바꾼다면 어떻게 바꾸고 싶은지, 그 이유와 함께 써 보세요.", minGrade: 4, maxGrade: 6 },

  // 논설문 / 의견 글쓰기 (고학년 중심)
  { category: "논설문", title: "학급 규칙 정하기", prompt: "우리 반에 꼭 필요한 규칙 한 가지를 정하고, 왜 그 규칙이 필요한지 이유를 들어 써 보세요.", minGrade: 4, maxGrade: 6 },
  { category: "논설문", title: "휴대폰 사용에 대한 내 생각", prompt: "초등학생의 휴대폰 사용에 대한 내 생각을 이유와 함께 써 보세요.", minGrade: 5, maxGrade: 6 },
  { category: "논설문", title: "환경을 지키는 방법", prompt: "환경을 지키기 위해 우리가 실천할 수 있는 방법을 두 가지 이상 제안하는 글을 써 보세요.", minGrade: 4, maxGrade: 6 },
  { category: "논설문", title: "급식 시간에 대한 의견", prompt: "학교 급식 시간을 더 좋게 만들 수 있는 방법에 대해 내 의견을 써 보세요.", minGrade: 3, maxGrade: 5 },

  // 경험담 / 감사
  { category: "경험담", title: "처음 해 본 일", prompt: "내가 태어나서 처음으로 해 본 일 중 기억에 남는 경험을 자세히 써 보세요.", minGrade: 3, maxGrade: 6 },
  { category: "경험담", title: "친구와의 우정", prompt: "친한 친구와 있었던 일 중 기억에 남는 순간을 쓰고, 그 친구가 나에게 어떤 의미인지 써 보세요.", minGrade: 3, maxGrade: 6 },
  { category: "경험담", title: "고마운 사람에게", prompt: "나에게 고마운 사람 한 명을 떠올려, 왜 고마운지 편지처럼 써 보세요.", minGrade: 2, maxGrade: 6 },
  { category: "경험담", title: "실수했던 경험", prompt: "예전에 실수했던 일을 떠올려 쓰고, 그때 무엇을 배웠는지 써 보세요.", minGrade: 4, maxGrade: 6 },

  // 저학년 쉬운 주제
  { category: "일기", title: "내가 좋아하는 음식", prompt: "내가 가장 좋아하는 음식과 그 음식을 왜 좋아하는지 써 보세요.", minGrade: 1, maxGrade: 2 },
  { category: "상상글쓰기", title: "구름 위 나라", prompt: "구름 위에 나만의 나라가 있다면 어떤 모습일지 상상해서 써 보세요.", minGrade: 1, maxGrade: 2 },
  { category: "일기", title: "내가 잘하는 것", prompt: "내가 잘하는 것 한 가지를 소개하고, 어떻게 그것을 잘하게 되었는지 써 보세요.", minGrade: 1, maxGrade: 3 },
];
