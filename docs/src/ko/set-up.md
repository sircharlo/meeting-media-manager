# 왕국회관에 M³ 설정하기 {#set-up}

10분 정도 걸립니다. 회중 이름을 알아 두고, 먼저 TV나 프로젝터를 연결하십시오.

## M³ 설치하기 {#install}

미디어를 표시할 컴퓨터에 [M³를 다운로드](/download)한 다음 여십시오. 여러 사람이 각자의 계정으로 그 컴퓨터를 사용한다면 M³를 모든 사용자용으로 설치하십시오.

## 질문에 답하기 {#first-questions}

M³를 처음 열면 몇 가지 질문이 나옵니다. 답은 모두 나중에 [설정](/settings-guide)에서 바꿀 수 있습니다.

1. **M³의 언어**: 버튼과 메뉴에 사용되는 언어입니다. 미디어의 언어와 달라도 됩니다.
2. **프로필 형식**: 회중에서 사용한다면 `app:regular`을 선택하십시오. `app:other`는 대회나 학교를 위한 것으로, 모든 미디어를 직접 추가합니다.
3. **회중**: `app:congregation-lookup`을 클릭하고 회중 이름과 도시를 입력하십시오. 그러면 M³가 회중의 언어와 집회 요일 및 시간을 채워 줍니다. 회중을 찾을 수 없으면 직접 입력하십시오.
4. **미디어 언어**: 동영상, 노래, 이미지의 언어입니다.
5. **집회 요일 및 시간**: M³가 이 정보에 따라 미디어, 음악, 카운트다운을 준비하므로 맞는지 확인하십시오.
6. **노래책 동영상**: 미리 모두 다운로드해 두면 매주 미디어가 더 빨리 준비됩니다. 그러려면 디스크 공간이 몇 GB 더 필요합니다.
7. **공유 폴더**: 회중에서 집회용 파일을 Dropbox, OneDrive, iCloud Drive, Google Drive에 보관한다면 ‘예’라고 답하십시오. [작동 방식을 알아보십시오](/add-media#shared-folder).
8. **Zoom 및 OBS Studio**: 왕국회관에서 사용하는 것에 ‘예’라고 답하거나 나중에 설정하십시오. [어느 것이 필요합니까?](/zoom-obs)

그다음 M³가 다가오는 집회의 미디어를 다운로드합니다.

## TV에 미디어 표시하기 {#tv}

1. 컴퓨터의 디스플레이 설정에서 TV나 프로젝터가 바탕 화면을 복제하지 않고 **확장**하도록 설정하십시오.
2. M³에서 창 아래쪽에 있는 화면 모양 버튼을 클릭하십시오.
3. `app:window-type`에서 `app:full-screen`을 선택하십시오. 화면이 세 개 이상이면 미디어를 표시할 화면도 선택하십시오.

<AppPicture name="media-display" />

이제 TV에 올해의 성구가 표시됩니다. 항목과 항목 사이에는 모두에게 이 화면이 보입니다.

이 버튼이 없으면 [`app:enableMediaDisplayButton`](/settings-guide#media-display-button)를 켜십시오.

## M³가 알 수 없는 날짜 추가하기 {#dates}

설정의 `app:congregationMeetings`에서 다음을 입력하십시오.

- [`app:coWeek`](/settings-guide#circuit-overseer-week): M³가 그 주의 평일 집회를 화요일로 옮기고, 회중 성서 연구와 마치는 노래를 뺍니다.
- [`app:memorialDate`](/settings-guide#memorial-date): M³가 기념식 동안 표시할 이미지를 준비합니다.
- [`app:meetingScheduleChangeDate`](/settings-guide#meeting-schedule-changes): 그 날짜부터 집회 요일이나 시간이 바뀝니다. 한 주만 바뀐다면 `app:meetingScheduleChangeOnce`도 켜십시오.

## 집회 전에 시험해 보기 {#try-it}

1. 다음 집회 날짜를 여십시오. 미디어가 모두 있고 경고가 없어야 합니다.
2. 동영상을 재생하여 TV에 화면이 나오는지, 왕국회관에 소리가 들리는지 확인하십시오.
3. 이미지를 표시한 다음 중지하십시오. 올해의 성구가 다시 나타나야 합니다.
4. Zoom을 사용한다면, 집에 있는 사람에게 동영상이 잘 보이고 들리는지 물어보십시오.

## 회중이나 컴퓨터가 둘 이상인 경우 {#more}

- **여러 회중이나 그룹**: 왼쪽 아래의 `app:titles.profileSelection`을 클릭하십시오. 회중이나 그룹마다 프로필이 따로 있으며, 집회와 설정도 따로 관리됩니다.
- **다른 컴퓨터**: 설정의 `app:advanced`에서 `app:export-profile-settings`를 선택하십시오. 그 컴퓨터에서는 M³의 첫 번째 질문에서 `app:import-profile-settings`를 선택하십시오.
- **바꾸면 안 되는 설정**: `app:advanced`에서 [`app:settings-pin-title`](/settings-guide#settings-pin)를 사용하십시오.

## Mac을 사용하는 경우 {#mac}

웹사이트를 표시하려면 M³에 화면 녹화 권한이 필요합니다. 업데이트 전에는 잘되었는데 지금은 웹사이트를 표시해도 TV가 계속 검게 나온다면 다음과 같이 하십시오.

1. Mac의 **시스템 설정**을 열고 **개인정보 보호 및 보안**, **화면 녹화**를 차례로 여십시오.
2. 빼기 버튼으로 목록에서 M³를 제거한 다음, 더하기 버튼으로 다시 추가하십시오.
3. M³를 다시 여십시오.
