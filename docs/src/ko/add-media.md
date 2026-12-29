# 미디어 추가 및 준비하기 {#add-media}

정규 집회의 미디어는 M³가 알아서 찾습니다. 여기서는 나머지 미디어를 추가하고, 다른 사람이 보기 전에 준비해 두는 방법을 설명합니다.

## 미디어 추가하기 {#add}

창 위쪽에서 날짜를 선택한 다음 `app:extra-media`를 클릭하십시오.

- `app:song`: 노래책에 있는 노래.
- `app:video`: 공식 웹사이트에 있는 동영상.
- `app:publication-media`: 잡지, 팜플렛, 서적에 있는 이미지와 동영상.
- `app:study-bible`: 성경의 한 장에 나오는 이미지, 동영상, 지도.
- `app:audio-bible`: 성구 낭독.
- `app:pt-media`: 공개 강연에 사용하는 미디어. [아래 설명을 보십시오](#public-talk).

컴퓨터에 있는 이미지, 동영상, 오디오 파일, PDF 파일, JWPUB 파일, JW Library 재생 목록을 목록으로 드래그할 수도 있습니다.

## 공개 강연 {#public-talk}

M³는 어떤 강연을 하게 될지 알 수 없으므로, 강연 미디어는 직접 추가해야 합니다.

1. 연사의 골자 번호를 알아보고, 회중의 S-34 또는 S-34mp 파일을 준비하십시오.
2. 공개 집회 날짜를 선택한 다음 `app:extra-media`, `app:pt-media`를 차례로 선택하십시오.
3. 처음에는 그 파일을 선택하십시오. M³가 파일을 보관해 두고 다음 강연 때도 사용합니다.
4. 강연을 클릭하면 그 강연의 미디어가 추가됩니다.

연사가 자신의 이미지나 동영상을 가져오면 그 파일을 목록으로 드래그하십시오.

## 공유 폴더 {#shared-folder}

Dropbox, OneDrive, iCloud Drive, Google Drive에 있는 폴더를 사용하면 집에서 미디어를 준비하거나 다른 사람에게서 미디어를 받을 수 있습니다.

1. 설정의 `app:integrations`에서 [`app:enableFolderWatcher`](/settings-guide#enable-folder-watcher)를 켜고 폴더를 선택하십시오. 이 용도로만 사용할 새 폴더가 가장 좋습니다.
2. M³는 그 안에 다가오는 집회마다 폴더를 하나씩 만들고, `2026-03-25 수요일`처럼 집회 날짜로 이름을 붙입니다.
3. 어느 컴퓨터에서든 집회 폴더에 파일을 넣으십시오. 파일이 그 집회에 자동으로 추가됩니다.

집회 날짜가 바뀌면 M³가 그 집회의 폴더를 안에 있는 파일과 함께 새 날짜로 옮깁니다.

인터넷이 안 될 때도 파일을 사용할 수 있도록, 폴더가 왕국회관 컴퓨터에 항상 남아 있게 ‘오프라인 사용 가능’으로 설정하십시오.

한 주가 끝나면 M³가 그 주의 폴더를 삭제하며, **폴더를 공유하는 모든 사람에게서** 사라집니다. 폴더를 남겨 두려면 [`app:deletePastWatchedFolders`](/settings-guide#delete-past-watched-folders)를 끄십시오.

## 목록 정리하기 {#order}

- **항목 이동하기**: 항목을 드래그하거나 `app:more-options`, `app:move-to-section`을 차례로 선택하십시오.
- **모두 원래 순서로 되돌리기**: 창 위쪽에 있는 `app:reset-sort-order`를 클릭하십시오.
- **사용하지 않을 항목 숨기기**: 항목 메뉴에서 `app:hide-from-list`를 선택하십시오. 다시 표시하려면 `app:extra-media`, `app:show-hidden-media`를 차례로 선택하십시오.
- **추가한 항목 제거하기**: 항목 메뉴에서 `app:delete-media`를 선택하십시오.
- **표시할 때를 기억하기**: [`app:enableMediaItemNotes`](/settings-guide#enable-media-item-notes)를 켜면 동영상 직전에 연사가 할 말 등을 본인에게만 보이는 메모로 적어 둘 수 있습니다.
- **실수 되돌리기**: [`app:enableMediaListUndo`](/settings-guide#enable-media-list-undo)를 켠 상태에서 **Ctrl+Z**를 누르십시오.

<AppPicture name="item-menu" />

집회가 없는 날에는 `app:edit-sections`으로 목록을 원하는 대로 나눌 수 있습니다. 예를 들어 특별 프로그램이 있을 때 유용합니다.

## 동영상의 일부만 재생하기 {#trim}

1. 항목 메뉴에서 `app:media-prepare`를 선택하거나 썸네일에 있는 재생 시간을 클릭하십시오.
2. 시작할 지점으로 이동하여 `app:media-prepare-start-here`을 클릭하십시오.
3. 끝낼 지점으로 이동하여 `app:media-prepare-end-here`를 클릭하십시오.

여기서 하는 일은 다른 사람에게 보이거나 들리지 않습니다. 화살표 키를 누르면 한 프레임씩, **Shift** 키와 함께 누르면 1초씩 이동합니다. `1:05.5`와 같이 정확한 시간을 입력할 수도 있습니다.

다시 동영상 전체를 재생하려면 같은 화면에서 `app:reset`를 클릭하십시오.

## 이미지를 미리 확대해 두기 {#zoom-in}

이미지 메뉴에서 `app:media-prepare`를 선택하십시오. 마우스 휠로 확대한 다음, 보여 줄 부분이 나오도록 이미지를 드래그하십시오. TV에 그 모습 그대로 표시됩니다.

<AppPicture name="prepare" />

## 미디어를 폴더에 저장하기 {#export}

USB 드라이브 등에 각 집회의 미디어 사본을 만들어 두려면 [`app:enableMediaAutoExport`](/settings-guide#enable-media-auto-export)를 켜십시오. M³가 날짜마다 폴더를 하나씩 만들고 최신 상태로 유지합니다.

집회 전체가 Zoom으로 열릴 때 [모든 것을 Zoom에서 재생](/everyone-on-zoom)할 수 있도록, M³는 그 폴더의 사진을 동영상으로 변환할 수도 있습니다.
