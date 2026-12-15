탈출스튜디오 배포 파일

구성
- index.html : 스튜디오 홈페이지
- 실물 크기.html
- 잔상 탈출맵.html
- 보이는 대로.html

GitHub Pages 공개 방법
1. GitHub에서 새 Repository를 만듭니다. 예: escape-studio
2. Public으로 설정합니다.
3. 이 ZIP의 압축을 풀고 파일 4개를 저장소 최상위(root)에 업로드합니다.
4. 저장소 Settings > Pages로 이동합니다.
5. Build and deployment에서 Deploy from a branch를 선택합니다.
6. Branch: main / Folder: /(root)를 선택하고 Save를 누릅니다.
7. 잠시 기다린 뒤 Pages에 표시되는 주소를 엽니다.

주의
- index.html과 게임 HTML 3개는 같은 폴더(저장소 최상위)에 있어야 합니다.
- 게임 내부의 Three.js 등 외부 CDN 리소스를 불러오므로 인터넷 연결이 필요합니다.
- GitHub 계정 비밀번호, 인증번호, 복구 코드를 다른 사람에게 공유하지 마세요.
