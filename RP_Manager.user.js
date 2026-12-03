
그럼 저 말대로 렉이걸렷던게 맞아?

(수요일) 오후 3:16
응. 리롤이나 주입·해제 버튼을 누른 뒤 기다림이 길어진 건 코드로도 설명돼. 매니저가 리롤 전에 주입 위치를 옮기면서 이미 확인한 답변을 다시 조회했고, 그 요청이 끝나야 리롤이 시작됐어. 0.18.1에서 그 중복 조회를 줄였어.

다만 최근 들어 갑자기 느려진 이유까지 확인된 건 아니야. 중복 조회는 이전 버전에도 있었고, 실제 크랙 서버에서 당시 응답이 얼마나 늦었는지는 측정하지 못했어.

(수요일) 오후 3:16
사용자 첨부 파일
라는데

오전 2:24
0.18.1의 버튼 배치 코드는 이전 버전과 같아. 모의 Chrome에서 모델 옆에 붙을 자리가 없으면 PC 화면 오른쪽에 WISH가 뜨고, Tampermonkey 메뉴로도 열리는 걸 확인했어. 제보자 화면에서 왜 사라졌는지는 아직 확인이 필요해.

0.18.1이면 맞아! 일단 크랙 채팅방 새로고침하고, PC면 모델 옆 말고 화면 오른쪽 위쪽에 WISH 떠 있는지도 봐주라. 거기도 없으면 그 채팅방에서 템퍼몽키 아이콘 눌러서 🪽 RP Manager 열기가 뜨는지, 눌렀을 때 창은 열리는지 알려줘. PC인지 모바일인지도 같이 알려주면 확인해볼게. 재설치나 자료 초기화는 안 해도 됨!

오전 2:27
사용자 첨부 파일
리롤안돼?

오후 7:05
돼. 0.18.1은 주입이 켜진 상태에서도 리롤을 지원해. 버튼을 누르면 매니저가 주입을 이전 AI 답변으로 옮긴 뒤 리롤을 실행해. 이 과정은 모의 Chrome에서 확인했어.

다만 첫 턴처럼 옮겨 붙일 이전 AI 답변이 없거나, 서버에서 주입 이동을 확인하지 못하면 리롤이 멈출 수 있어. 그럴 땐 주입 해제 → 리롤 → 다시 주입 순서로 하면 돼.

저 사람은 어떤 버전인지, 눌렀을 때 경고가 뜨는지부터 확인해야 정확한 원인을 알 수 있어.

오후 7:05
사용자 첨부 파일
그렇다는데

오후 7:08
‘리롤용 컨텍스트 준비 중’만 계속 뜨는 현상, 모의 서버에서 재현했어. 크랙 요청이 아무 응답도 돌려주지 않으면 매니저가 계속 기다리면서 다음 리롤 클릭도 막고 있었어.

0.18.2에서는 응답이 없으면 시간 초과를 안내하고, 다시 리롤을 누를 수 있게 고쳤어. Chrome에서 첫 요청을 일부러 끊었을 때 주입이 유지되고, 두 번째 클릭으로 리롤이 시작되는 것까지 확인했어. 자동 테스트 359개도 통과했어. 제보자 환경에서 같은 원인이었는지는 아직 확인 전이야.

위시 RP Manager 0.18.2 전체 설치 파일 다운로드

오후 7:10



결과_RP_Manager_0.18.2
Wish_RP_Manager_v0.18.2.user.js
// ==UserScript==
// @name         🪽위시 RP Manager
// @namespace    local.rp.context.manager
// @version      0.18.2
// @description  장기 RP용 현재상태·날짜로그·연속성 타임라인·캐릭터 설정을 관리하고, 검수형 AI 생성과 필요한 컨텍스트 자동 주입을 지원합니다.
// @author       User
// @license      All Rights Reserved
// @homepageURL  https://github.com/llljjj0601-cpu/rp-manager
// @updateURL    https://raw.githubusercontent.com/llljjj0601-cpu/rp-manager/main/RP_Manager.user.js
// @downloadURL  https://raw.githubusercontent.com/llljjj0601-cpu/rp-manager/main/RP_Manager.user.js
// @match        https://crack.wrtn.ai/stories/*/episodes/*
// @match        https://crack.wrtn.ai/characters/*/chats/*
// @match        https://crack.wrtn.ai/u/*/c/*
// @connect      crack-api.wrtn.ai
// @connect      contents-api.wrtn.ai
// @connect      generativelanguage.googleapis.com
// @connect      firebaseappcheck.googleapis.com
// @connect      content-firebaseappcheck.googleapis.com
// @connect      firebaseinstallations.googleapis.com
// @connect      www.gstatic.com
// @connect      oauth2.googleapis.com
// @connect      aiplatform.googleapis.com
// @connect      *.aiplatform.googleapis.com
// @connect      api.deepseek.com
// @connect      *
// @grant        GM_addStyle
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_listValues
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_deleteValue
// @sandbox      DOM
// @noframes
// @run-at       document-end
// ==/UserScript==

파일 필터
⋮⋮⋮⋮
