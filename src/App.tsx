import { Flex } from './uis/flex/flex';
import { Header } from './uis/header/header';
import { LinkCard } from './uis/linkCard/linkCard';
import { Avatar } from './uis/avatar/avatar';
import { Tag } from './uis/tag/tag';
// import iconImage from './assets/icon.jpg'

/* === プロフィール部分 === */
const ProfileSection = () => {
  return (
    <div className="flex flex-col items-center text-center gap-3 pt-12 pb-2">
      {/* === Step 1. アイコンを表示させる */}
      <Avatar initials="YS" size={96} />

      <div className="mt-2">
        <span className="text-2xl font-bold text-[#3a3028] m-0">鈴木 優斗</span>
        <p className="text-sm text-[#8a7a6c] mt-0.5">Suzuki Yuto</p>
      </div>
      <p className="text-sm text-[#6b5744]">
        福岡工業大学 情報工学部　情報システム工学科 4年
      </p>
      <p className="text-xs text-[#8a7a6c]">📍 福岡</p>
      <p className="text-sm text-[#6b5744] leading-relaxed max-w-[320px] mt-1">
        量子コンピューティング・AIを学んでいます。
        Web等のプログラミングも興味があります。 よろしくお願いします！
      </p>
    </div>
  );
};

type LinkData = {
  title: string;
  subtitle: string;
  url: string;
};

/* === Step 3. リンクを表示させる */
const SocialLinkSection = () => {
  const socialLinks: LinkData[] = [
    {
      title: 'X (Twitter)',
      subtitle: '@y1cj4ryml668094',
      url: 'https://x.com/y1cj4ryml668094',
    },
    {
      title: 'GitHub',
      subtitle: 'yutofoot8243-beep',
      url: 'https://github.com/yutofoot8243-beep',
    },
  ];

  return (
    <Flex direction="column" gap="md">
      <Header title="SNS" as="h2" />
      {socialLinks.map((link) => (
        <LinkCard
          title={link.title}
          subtitle={link.subtitle}
          href={link.url}
          key={link.url}
        />
      ))}
    </Flex>
  );
};

/* Step Ex1. SNS以外のリンクも表示させる */
const PersonalLinkSection = () => {
  // const personalLinks: LinkData[] = [
  //   {
  //     title: 'ポートフォリオサイト',
  //     subtitle: 'これまで作った作品',
  //     url: 'https://portfolio.example.com',
  //   },
  //   {
  //     title: '技術ブログ',
  //     subtitle: 'エンジニアブログ',
  //     url: 'https://taro-blog.example.com',
  //   },
  // ]

  return (
    <Flex direction="column" gap="md">
      <Header title="Links" as="h2" />
    </Flex>
  );
};

/* === Step Ex2. タグを表示させる */
const TagSection = () => {
  const tags = [
    'Python',
    'TypeScript',
    'React',
    'AI・データサイエンス',
    '量子コンピューティング',
  ];

  return (
    <Flex direction="row" gap="sm" wrap="wrap" justify="center">
      {tags.map((tag) => (
        <Tag label={tag} key={tag} />
      ))}
    </Flex>
  );
};

/* === ページ本体 === */
function App() {
  return (
    <div className="flex flex-col items-center gap-8 px-6 pb-16">
      <ProfileSection />
      <SocialLinkSection />
      {/* <PersonalLinkSection /> */}
      <TagSection />
    </div>
  );
}

export default App;
