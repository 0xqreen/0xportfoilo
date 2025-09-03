

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm z-50 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold text-slate-900 dark:text-white">
              Portfolio
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">About</a>
              <a href="#skills" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">Skills</a>
              <a href="#projects" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">Projects</a>
              <a href="#contact" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="mb-8">
              <div className="w-32 h-32 mx-auto bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                JD
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">
              안녕하세요! 👋
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                개발자 홍길동입니다
              </span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
              풀스택 웹 개발자로서 사용자 경험을 최우선으로 하는 
              혁신적인 웹 애플리케이션을 개발하고 있습니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#projects"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
              >
                프로젝트 보기
              </a>
              <a
                href="#contact"
                className="border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 px-8 py-3 rounded-lg font-medium transition-colors"
              >
                연락하기
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">About Me</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">개발자로서의 여정과 철학</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                열정적인 풀스택 개발자
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                3년차 풀스택 개발자로서 React, Next.js, Node.js를 주력으로 하여 
                사용자 중심의 웹 애플리케이션을 개발하고 있습니다. 
                새로운 기술을 배우고 적용하는 것을 즐기며, 
                팀과의 협업을 통해 더 나은 결과물을 만들어내는 것에 보람을 느낍니다.
              </p>
              <ul className="space-y-2 text-slate-600 dark:text-slate-300">
                <li>🎯 사용자 경험(UX)을 최우선으로 생각하는 개발</li>
                <li>🚀 최신 기술 트렌드에 대한 지속적인 학습</li>
                <li>🤝 효과적인 팀 협업과 커뮤니케이션</li>
                <li>📈 지속적인 성장과 개선에 대한 열정</li>
              </ul>
            </div>
            <div className="bg-slate-100 dark:bg-slate-700 rounded-lg p-8">
              <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-4">경력</h4>
              <div className="space-y-4">
                <div>
                  <h5 className="font-semibold text-slate-900 dark:text-white">Frontend Developer</h5>
                  <p className="text-slate-600 dark:text-slate-300 text-sm">테크스타트업 | 2022 - 현재</p>
                </div>
                <div>
                  <h5 className="font-semibold text-slate-900 dark:text-white">Junior Developer</h5>
                  <p className="text-slate-600 dark:text-slate-300 text-sm">웹에이전시 | 2021 - 2022</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Skills</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">제가 다룰 수 있는 기술들</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Frontend</h3>
              <div className="space-y-3">
                {['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue.js'].map((skill) => (
                  <div key={skill} className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-300">{skill}</span>
                    <div className="w-20 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{width: '85%'}}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Backend</h3>
              <div className="space-y-3">
                {['Node.js', 'Express', 'Python', 'PostgreSQL', 'MongoDB'].map((skill) => (
                  <div key={skill} className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-300">{skill}</span>
                    <div className="w-20 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{width: '75%'}}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Tools</h3>
              <div className="space-y-3">
                {['Git', 'Docker', 'AWS', 'Figma', 'Jest'].map((skill) => (
                  <div key={skill} className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-300">{skill}</span>
                    <div className="w-20 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{width: '80%'}}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Projects</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">제가 진행한 주요 프로젝트들</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((project) => (
              <div key={project} className="bg-slate-50 dark:bg-slate-700 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600"></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    프로젝트 {project}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 mb-4">
                    React와 Node.js로 개발한 풀스택 웹 애플리케이션입니다. 
                    사용자 친화적인 인터페이스와 효율적인 백엔드 로직을 구현했습니다.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full">React</span>
                    <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-sm rounded-full">Node.js</span>
                    <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-sm rounded-full">MongoDB</span>
                  </div>
                  <div className="flex gap-3">
                    <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">Live Demo</a>
                    <a href="#" className="text-slate-600 dark:text-slate-300 hover:underline">GitHub</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Contact</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">언제든지 연락주세요!</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">연락처 정보</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <span className="text-blue-600 dark:text-blue-400">📧</span>
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">이메일</p>
                    <p className="text-slate-600 dark:text-slate-300">hongdong@example.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                    <span className="text-green-600 dark:text-green-400">📱</span>
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">전화</p>
                    <p className="text-slate-600 dark:text-slate-300">010-1234-5678</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                    <span className="text-purple-600 dark:text-purple-400">🔗</span>
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">LinkedIn</p>
                    <p className="text-slate-600 dark:text-slate-300">linkedin.com/in/hongdong</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    이름
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-white"
                    placeholder="홍길동"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    이메일
                  </label>
                  <input
                    type="email"
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-white"
                    placeholder="example@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    메시지
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-white"
                    placeholder="안녕하세요..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                >
                  메시지 보내기
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p>&copy; 2024 홍길동. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}



