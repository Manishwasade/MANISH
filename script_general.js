(function(){
var translateObjs = {};
function trans(a, b) {
    var c = arguments['length'] === 0x1 ? [arguments[0x0]] : Array['apply'](null, arguments);
    return translateObjs[c[0x0]] = c, '';
}
function regTextVar(a, b) {
    var c = ![];
    return d(b);
    function d(k, l) {
        switch (k['toLowerCase']()) {
        case 'title':
        case 'subtitle':
        case 'photo.title':
        case 'photo.description':
            var m = (function () {
                switch (k['toLowerCase']()) {
                case 'title':
                case 'photo.title':
                    return 'media.label';
                case 'subtitle':
                    return 'media.data.subtitle';
                case 'photo.description':
                    return 'media.data.description';
                }
            }());
            if (m)
                return function () {
                    var r, s, t = (l && l['viewerName'] ? this['getComponentByName'](l['viewerName']) : undefined) || this['getMainViewer']();
                    if (k['toLowerCase']()['startsWith']('photo'))
                        r = this['getByClassName']('PhotoAlbumPlayListItem')['filter'](function (v) {
                            var w = v['get']('player');
                            return w && w['get']('viewerArea') == t;
                        })['map'](function (v) {
                            return v['get']('media')['get']('playList');
                        });
                    else
                        r = this['_getPlayListsWithViewer'](t), s = j['bind'](this, t);
                    if (!c) {
                        for (var u = 0x0; u < r['length']; ++u) {
                            r[u]['bind']('changing', f, this);
                        }
                        c = !![];
                    }
                    return i['call'](this, r, m, s);
                };
            break;
        case 'tour.name':
        case 'tour.description':
            return function () {
                return this['get']('data')['tour']['locManager']['trans'](k);
            };
        default:
            if (k['toLowerCase']()['startsWith']('viewer.')) {
                var n = k['split']('.'), o = n[0x1];
                if (o) {
                    var p = n['slice'](0x2)['join']('.');
                    return d(p, { 'viewerName': o });
                }
            } else {
                if (k['toLowerCase']()['startsWith']('quiz.') && 'Quiz' in TDV) {
                    var q = undefined, m = (function () {
                            switch (k['toLowerCase']()) {
                            case 'quiz.questions.answered':
                                return TDV['Quiz']['PROPERTY']['QUESTIONS_ANSWERED'];
                            case 'quiz.question.count':
                                return TDV['Quiz']['PROPERTY']['QUESTION_COUNT'];
                            case 'quiz.items.found':
                                return TDV['Quiz']['PROPERTY']['ITEMS_FOUND'];
                            case 'quiz.item.count':
                                return TDV['Quiz']['PROPERTY']['ITEM_COUNT'];
                            case 'quiz.score':
                                return TDV['Quiz']['PROPERTY']['SCORE'];
                            case 'quiz.score.total':
                                return TDV['Quiz']['PROPERTY']['TOTAL_SCORE'];
                            case 'quiz.time.remaining':
                                return TDV['Quiz']['PROPERTY']['REMAINING_TIME'];
                            case 'quiz.time.elapsed':
                                return TDV['Quiz']['PROPERTY']['ELAPSED_TIME'];
                            case 'quiz.time.limit':
                                return TDV['Quiz']['PROPERTY']['TIME_LIMIT'];
                            case 'quiz.media.items.found':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_ITEMS_FOUND'];
                            case 'quiz.media.item.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_ITEM_COUNT'];
                            case 'quiz.media.questions.answered':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                            case 'quiz.media.question.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTION_COUNT'];
                            case 'quiz.media.score':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_SCORE'];
                            case 'quiz.media.score.total':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_TOTAL_SCORE'];
                            case 'quiz.media.index':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'];
                            case 'quiz.media.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_COUNT'];
                            case 'quiz.media.visited':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_VISITED_COUNT'];
                            default:
                                var s = /quiz\.([\w_]+)\.(.+)/['exec'](k);
                                if (s) {
                                    q = s[0x1];
                                    switch ('quiz.' + s[0x2]) {
                                    case 'quiz.score':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['SCORE'];
                                    case 'quiz.score.total':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['TOTAL_SCORE'];
                                    case 'quiz.media.items.found':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEMS_FOUND'];
                                    case 'quiz.media.item.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEM_COUNT'];
                                    case 'quiz.media.questions.answered':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                                    case 'quiz.media.question.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTION_COUNT'];
                                    case 'quiz.questions.answered':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTIONS_ANSWERED'];
                                    case 'quiz.question.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTION_COUNT'];
                                    case 'quiz.items.found':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEMS_FOUND'];
                                    case 'quiz.item.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEM_COUNT'];
                                    case 'quiz.media.score':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_SCORE'];
                                    case 'quiz.media.score.total':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_TOTAL_SCORE'];
                                    }
                                }
                            }
                        }());
                    if (m)
                        return function () {
                            var r = this['get']('data')['quiz'];
                            if (r) {
                                if (!c) {
                                    if (q != undefined) {
                                        if (q == 'global') {
                                            var s = this['get']('data')['quizConfig'], t = s['objectives'];
                                            for (var u = 0x0, v = t['length']; u < v; ++u) {
                                                r['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], h['call'](this, t[u]['id'], m), this);
                                            }
                                        } else
                                            r['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], h['call'](this, q, m), this);
                                    } else
                                        r['bind'](TDV['Quiz']['EVENT_PROPERTIES_CHANGE'], g['call'](this, m), this);
                                    c = !![];
                                }
                                try {
                                    var w = 0x0;
                                    if (q != undefined) {
                                        if (q == 'global') {
                                            var s = this['get']('data')['quizConfig'], t = s['objectives'];
                                            for (var u = 0x0, v = t['length']; u < v; ++u) {
                                                w += r['getObjective'](t[u]['id'], m);
                                            }
                                        } else
                                            w = r['getObjective'](q, m);
                                    } else {
                                        w = r['get'](m);
                                        if (m == TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'])
                                            w += 0x1;
                                    }
                                    return w;
                                } catch (x) {
                                    return undefined;
                                }
                            }
                        };
                }
            }
            break;
        }
        return function () {
            return '';
        };
    }
    function e() {
        var k = this['get']('data');
        k['updateText'](k['translateObjs'][a]);
    }
    function f(k) {
        var l = k['data']['nextSelectedIndex'];
        if (l >= 0x0) {
            var m = k['source']['get']('items')[l], n = function () {
                    m['unbind']('begin', n, this), e['call'](this);
                };
            m['bind']('begin', n, this);
        }
    }
    function g(k) {
        return function (l) {
            k in l && e['call'](this);
        }['bind'](this);
    }
    function h(k, l) {
        return function (m, n) {
            k == m && l in n && e['call'](this);
        }['bind'](this);
    }
    function i(k, l, m) {
        for (var n = 0x0; n < k['length']; ++n) {
            var o = k[n], p = o['get']('selectedIndex');
            if (p >= 0x0) {
                var q = l['split']('.'), r = o['get']('items')[p];
                if (m !== undefined && !m['call'](this, r))
                    continue;
                for (var s = 0x0; s < q['length']; ++s) {
                    if (r == undefined)
                        return '';
                    r = 'get' in r ? r['get'](q[s]) : r[q[s]];
                }
                return r;
            }
        }
        return '';
    }
    function j(k, l) {
        var m = l['get']('player');
        return m !== undefined && m['get']('viewerArea') == k;
    }
}
var script = {"children":["this.MainViewer","this.Button_C41527E8_C814_C4FF_41E0_0FFBEE113354","this.Button_C72DCDA8_C815_C57F_41E2_B3F2443F984C"],"layout":"absolute","start":"this.init()","id":"rootPlayer","defaultMenu":["fullscreen","mute","rotation"],"data":{"displayTooltipInTouchScreens":true,"defaultLocale":"en","history":{},"locales":{"en":"locale/en.txt"},"textToSpeechConfig":{"pitch":1,"speechOnTooltip":false,"speechOnInfoWindow":false,"rate":1,"volume":1,"stopBackgroundAudio":false,"speechOnQuizQuestion":false},"name":"Player461"},"backgroundColor":["#FFFFFF"],"minHeight":0,"minWidth":0,"hash": "074389490d22d4fa8f882342f75001ab3d5be8edc5aa70393e0bcceba2c9f2ae", "definitions": [{"class":"PanoramaPlayer","aaEnabled":true,"arrowKeysAction":"translate","keepModel3DLoadedWithoutLocation":true,"displayPlaybackBar":true,"viewerArea":"this.MainViewer","id":"MainViewerPanoramaPlayer","touchControlMode":"drag_rotation","mouseControlMode":"drag_rotation"},{"id":"panorama_C41139D0_C813_CD2F_41C8_749787CC8E1B","class":"Panorama","hfovMax":150,"vfov":180,"data":{"label":"real +3d mode"},"partial":true,"hfov":270,"label":trans('panorama_C41139D0_C813_CD2F_41C8_749787CC8E1B.label'),"thumbnailUrl":"media/panorama_C41139D0_C813_CD2F_41C8_749787CC8E1B_t.webp","frames":[{"left":{"class":"ImageResource","levels":[{"colCount":2,"height":1024,"url":"media/panorama_C41139D0_C813_CD2F_41C8_749787CC8E1B_0/l/0/{row}_{column}.webp","tags":"ondemand","rowCount":2,"class":"TiledImageResourceLevel","width":1024},{"colCount":1,"height":512,"url":"media/panorama_C41139D0_C813_CD2F_41C8_749787CC8E1B_0/l/1/{row}_{column}.webp","tags":["ondemand","preload"],"rowCount":1,"class":"TiledImageResourceLevel","width":512}]},"class":"CubicPanoramaFrame","front":{"class":"ImageResource","levels":[{"colCount":2,"height":1024,"url":"media/panorama_C41139D0_C813_CD2F_41C8_749787CC8E1B_0/f/0/{row}_{column}.webp","tags":"ondemand","rowCount":2,"class":"TiledImageResourceLevel","width":1024},{"colCount":1,"height":512,"url":"media/panorama_C41139D0_C813_CD2F_41C8_749787CC8E1B_0/f/1/{row}_{column}.webp","tags":["ondemand","preload"],"rowCount":1,"class":"TiledImageResourceLevel","width":512}]},"top":{"class":"ImageResource","levels":[{"colCount":2,"height":1024,"url":"media/panorama_C41139D0_C813_CD2F_41C8_749787CC8E1B_0/u/0/{row}_{column}.webp","tags":"ondemand","rowCount":2,"class":"TiledImageResourceLevel","width":1024},{"colCount":1,"height":512,"url":"media/panorama_C41139D0_C813_CD2F_41C8_749787CC8E1B_0/u/1/{row}_{column}.webp","tags":["ondemand","preload"],"rowCount":1,"class":"TiledImageResourceLevel","width":512}]},"bottom":{"class":"ImageResource","levels":[{"colCount":2,"height":1024,"url":"media/panorama_C41139D0_C813_CD2F_41C8_749787CC8E1B_0/d/0/{row}_{column}.webp","tags":"ondemand","rowCount":2,"class":"TiledImageResourceLevel","width":1024},{"colCount":1,"height":512,"url":"media/panorama_C41139D0_C813_CD2F_41C8_749787CC8E1B_0/d/1/{row}_{column}.webp","tags":["ondemand","preload"],"rowCount":1,"class":"TiledImageResourceLevel","width":512}]},"right":{"class":"ImageResource","levels":[{"colCount":2,"height":1024,"url":"media/panorama_C41139D0_C813_CD2F_41C8_749787CC8E1B_0/r/0/{row}_{column}.webp","tags":"ondemand","rowCount":2,"class":"TiledImageResourceLevel","width":1024},{"colCount":1,"height":512,"url":"media/panorama_C41139D0_C813_CD2F_41C8_749787CC8E1B_0/r/1/{row}_{column}.webp","tags":["ondemand","preload"],"rowCount":1,"class":"TiledImageResourceLevel","width":512}]},"thumbnailUrl":"media/panorama_C41139D0_C813_CD2F_41C8_749787CC8E1B_t.webp"}],"hfovMin":"235%"},{"id":"mainPlayList","items":["this.PanoramaPlayListItem_5DE40644_4EE1_F4AA_41D1_869865D998B0","this.PanoramaPlayListItem_5DE42643_4EE1_F4AE_41D0_EB6A16EE8ABB"],"class":"PlayList"},{"class":"PanoramaCamera","id":"panorama_C41139D0_C813_CD2F_41C8_749787CC8E1B_camera","initialSequence":"this.sequence_C2A25EE6_C813_C4F3_41CF_64B1FAE4E6C9","initialPosition":{"pitch":-11.06,"hfov":150,"class":"PanoramaCameraPosition","yaw":-23.66},"enterPointingToHorizon":true},{"class":"PanoramaCamera","id":"panorama_C28F5CB1_C813_CB51_41E1_BF74E3B22DEE_camera","initialSequence":"this.sequence_C2A62EE6_C813_C4F3_41E6_5D4E2FECF6DA","initialPosition":{"pitch":-47.69,"class":"PanoramaCameraPosition","yaw":-17.16},"enterPointingToHorizon":true},{"paddingRight":0,"label":trans('Button_C41527E8_C814_C4FF_41E0_0FFBEE113354.label'),"horizontalAlign":"center","rollOverShadow":false,"layout":"horizontal","paddingTop":0,"shadowVerticalLength":0,"pressedBackgroundColor":["#000000"],"id":"Button_C41527E8_C814_C4FF_41E0_0FFBEE113354","paddingBottom":0,"fontSize":18,"left":"0.03%","backgroundColor":["#000000","#000000","#000000","#000000"],"fontStyle":"italic","tabIndex":0,"verticalAlign":"middle","minHeight":1,"data":{"name":"Button house info"},"fontWeight":"bold","minWidth":1,"fontFamily":"Oswald","shadowOpacity":0,"shadow":true,"backgroundColorRatios":[0,0.6666666666666666,0.6745098039215687,0.8196078431372549],"shadowSpread":1,"shadowColor":"#000000","rollOverBackgroundOpacity":0.8,"rollOverBackgroundColor":["#FF361B"],"pressedBackgroundColorRatios":[0],"width":174.4,"rollOverBackgroundColorRatios":[0],"fontColor":"#FFFFFF","bottom":"78.03%","class":"Button","iconHeight":0,"propagateClick":false,"height":40.06,"paddingLeft":0,"borderColor":"#000000","click":"this.setPanoramaCameraWithSpot(this.mainPlayList, this.PanoramaPlayListItem_5DE40644_4EE1_F4AA_41D1_869865D998B0, -17.16952273286711, -47.70027228623579, NaN || TDV.Player.DEFAULT_PANORAMA_HFOV); this.setPlayListSelectedIndex(this.mainPlayList, 0); this.setPanoramaCameraWithSpot(this.mainPlayList, this.PanoramaPlayListItem_5DE42643_4EE1_F4AE_41D0_EB6A16EE8ABB, -23.674908769089683, -11.066503793714475, 150 || TDV.Player.DEFAULT_PANORAMA_HFOV); this.setPlayListSelectedIndex(this.mainPlayList, 1)","backgroundOpacity":0,"iconWidth":0,"shadowBlurRadius":15,"pressedBackgroundOpacity":1},{"toolTipFontSize":"1.11vmin","subtitlesTextShadowOpacity":1,"firstTransitionDuration":0,"playbackBarHeadBorderRadius":0,"progressBorderColor":"#000000","vrPointerSelectionTime":2000,"subtitlesBorderColor":"#FFFFFF","left":0,"playbackBarHeadBackgroundColor":["#111111","#666666"],"toolTipBorderColor":"#767676","subtitlesFontFamily":"Arial","surfaceReticleSelectionColor":"#FFFFFF","progressBarBackgroundColor":["#3399FF"],"playbackBarBottom":5,"toolTipTextShadowColor":"#000000","playbackBarBorderSize":0,"playbackBarHeadBorderColor":"#000000","progressBackgroundColor":["#000000"],"vrThumbstickRotationStep":20,"toolTipShadowColor":"#333138","progressBottom":10,"playbackBarBackgroundColor":["#FFFFFF"],"playbackBarHeight":10,"data":{"name":"Main Viewer"},"subtitlesTextShadowVerticalLength":1,"subtitlesBottom":50,"propagateClick":false,"progressBorderSize":0,"subtitlesTextShadowHorizontalLength":1,"progressBarBorderSize":0,"progressHeight":2,"progressBarBorderRadius":2,"playbackBarHeadWidth":6,"playbackBarProgressBorderSize":0,"subtitlesFontColor":"#FFFFFF","playbackBarBackgroundColorDirection":"vertical","toolTipFontColor":"#606060","playbackBarRight":0,"subtitlesGap":0,"subtitlesTop":0,"toolTipPaddingBottom":4,"playbackBarProgressBorderRadius":0,"progressBackgroundColorRatios":[0],"id":"MainViewer","progressBorderRadius":2,"playbackBarProgressBackgroundColor":["#3399FF"],"progressRight":"33%","progressLeft":"33%","playbackBarHeadShadowOpacity":0.7,"subtitlesBackgroundColor":"#000000","progressOpacity":0.7,"subtitlesTextShadowColor":"#000000","minHeight":50,"playbackBarHeadShadowBlurRadius":3,"minWidth":100,"progressBarBorderColor":"#000000","progressBarBackgroundColorDirection":"horizontal","toolTipPaddingLeft":6,"playbackBarHeadHeight":15,"surfaceReticleColor":"#FFFFFF","playbackBarProgressBackgroundColorRatios":[0],"toolTipBackgroundColor":"#F6F6F6","progressBarBackgroundColorRatios":[0],"top":0,"playbackBarLeft":0,"vrPointerSelectionColor":"#FF6600","playbackBarBorderColor":"#FFFFFF","playbackBarHeadShadowColor":"#000000","playbackBarHeadBackgroundColorRatios":[0,1],"width":"100%","playbackBarHeadShadow":true,"playbackBarHeadBorderSize":0,"class":"ViewerArea","toolTipPaddingTop":4,"vrPointerColor":"#FFFFFF","playbackBarBorderRadius":0,"playbackBarBackgroundOpacity":1,"subtitlesFontSize":"3vmin","toolTipPaddingRight":6,"playbackBarProgressBorderColor":"#000000","height":"100%","subtitlesBackgroundOpacity":0.2,"toolTipFontFamily":"Arial"},{"overlays":["this.overlay_67721FBB_68C0_17F5_4185_73BA688E2326","this.overlay_66027EDC_68C0_19B3_41D3_308561A2E996"],"id":"panorama_C28F5CB1_C813_CB51_41E1_BF74E3B22DEE","class":"Panorama","hfovMax":130,"vfov":180,"data":{"label":"real"},"partial":true,"hfov":270,"label":trans('panorama_C28F5CB1_C813_CB51_41E1_BF74E3B22DEE.label'),"thumbnailUrl":"media/panorama_C28F5CB1_C813_CB51_41E1_BF74E3B22DEE_t.webp","frames":[{"left":{"class":"ImageResource","levels":[{"colCount":2,"height":1024,"url":"media/panorama_C28F5CB1_C813_CB51_41E1_BF74E3B22DEE_0/l/0/{row}_{column}.webp","tags":"ondemand","rowCount":2,"class":"TiledImageResourceLevel","width":1024},{"colCount":1,"height":512,"url":"media/panorama_C28F5CB1_C813_CB51_41E1_BF74E3B22DEE_0/l/1/{row}_{column}.webp","tags":["ondemand","preload"],"rowCount":1,"class":"TiledImageResourceLevel","width":512}]},"class":"CubicPanoramaFrame","front":{"class":"ImageResource","levels":[{"colCount":2,"height":1024,"url":"media/panorama_C28F5CB1_C813_CB51_41E1_BF74E3B22DEE_0/f/0/{row}_{column}.webp","tags":"ondemand","rowCount":2,"class":"TiledImageResourceLevel","width":1024},{"colCount":1,"height":512,"url":"media/panorama_C28F5CB1_C813_CB51_41E1_BF74E3B22DEE_0/f/1/{row}_{column}.webp","tags":["ondemand","preload"],"rowCount":1,"class":"TiledImageResourceLevel","width":512}]},"top":{"class":"ImageResource","levels":[{"colCount":2,"height":1024,"url":"media/panorama_C28F5CB1_C813_CB51_41E1_BF74E3B22DEE_0/u/0/{row}_{column}.webp","tags":"ondemand","rowCount":2,"class":"TiledImageResourceLevel","width":1024},{"colCount":1,"height":512,"url":"media/panorama_C28F5CB1_C813_CB51_41E1_BF74E3B22DEE_0/u/1/{row}_{column}.webp","tags":["ondemand","preload"],"rowCount":1,"class":"TiledImageResourceLevel","width":512}]},"bottom":{"class":"ImageResource","levels":[{"colCount":2,"height":1024,"url":"media/panorama_C28F5CB1_C813_CB51_41E1_BF74E3B22DEE_0/d/0/{row}_{column}.webp","tags":"ondemand","rowCount":2,"class":"TiledImageResourceLevel","width":1024},{"colCount":1,"height":512,"url":"media/panorama_C28F5CB1_C813_CB51_41E1_BF74E3B22DEE_0/d/1/{row}_{column}.webp","tags":["ondemand","preload"],"rowCount":1,"class":"TiledImageResourceLevel","width":512}]},"right":{"class":"ImageResource","levels":[{"colCount":2,"height":1024,"url":"media/panorama_C28F5CB1_C813_CB51_41E1_BF74E3B22DEE_0/r/0/{row}_{column}.webp","tags":"ondemand","rowCount":2,"class":"TiledImageResourceLevel","width":1024},{"colCount":1,"height":512,"url":"media/panorama_C28F5CB1_C813_CB51_41E1_BF74E3B22DEE_0/r/1/{row}_{column}.webp","tags":["ondemand","preload"],"rowCount":1,"class":"TiledImageResourceLevel","width":512}]},"thumbnailUrl":"media/panorama_C28F5CB1_C813_CB51_41E1_BF74E3B22DEE_t.webp"}],"hfovMin":"150%"},{"paddingRight":0,"label":trans('Button_C72DCDA8_C815_C57F_41E2_B3F2443F984C.label'),"horizontalAlign":"center","rollOverShadow":false,"layout":"horizontal","paddingTop":2,"shadowVerticalLength":0,"pressedBackgroundColor":["#000000"],"id":"Button_C72DCDA8_C815_C57F_41E2_B3F2443F984C","paddingBottom":0,"fontSize":18,"left":"2.17%","backgroundColor":["#000000"],"fontStyle":"italic","tabIndex":0,"verticalAlign":"middle","minHeight":1,"data":{"name":"Button house info"},"fontWeight":"bold","minWidth":1,"fontFamily":"Oswald","shadowOpacity":0,"shadow":true,"backgroundColorRatios":[0],"shadowSpread":1,"shadowColor":"#000000","rollOverBackgroundOpacity":0.8,"rollOverBackgroundColor":["#FF361B"],"pressedBackgroundColorRatios":[0],"width":146.4,"rollOverBackgroundColorRatios":[0],"fontColor":"#FFFFFF","bottom":"86.28%","class":"Button","iconHeight":0,"propagateClick":false,"height":40,"paddingLeft":0,"borderColor":"#000000","click":"this.setPanoramaCameraWithSpot(this.mainPlayList, this.PanoramaPlayListItem_5DE40644_4EE1_F4AA_41D1_869865D998B0, -17.16952273286711, -47.70027228623579, NaN || TDV.Player.DEFAULT_PANORAMA_HFOV); this.setPlayListSelectedIndex(this.mainPlayList, 0)","backgroundOpacity":0,"iconWidth":0,"shadowBlurRadius":15,"pressedBackgroundOpacity":1},{"class":"PanoramaPlayListItem","media":"this.panorama_C28F5CB1_C813_CB51_41E1_BF74E3B22DEE","player":"this.MainViewerPanoramaPlayer","id":"PanoramaPlayListItem_5DE40644_4EE1_F4AA_41D1_869865D998B0","camera":"this.panorama_C28F5CB1_C813_CB51_41E1_BF74E3B22DEE_camera","begin":"this.setEndToItemIndex(this.mainPlayList, 0, 1)","start":"this.pauseGlobalAudiosWhilePlayItem(this.mainPlayList, 0)"},{"class":"PanoramaPlayListItem","media":"this.panorama_C41139D0_C813_CD2F_41C8_749787CC8E1B","end":"this.trigger('tourEnded')","player":"this.MainViewerPanoramaPlayer","id":"PanoramaPlayListItem_5DE42643_4EE1_F4AE_41D0_EB6A16EE8ABB","camera":"this.panorama_C41139D0_C813_CD2F_41C8_749787CC8E1B_camera","begin":"this.setEndToItemIndex(this.mainPlayList, 1, 0)"},{"class":"PanoramaCameraSequence","id":"sequence_C2A25EE6_C813_C4F3_41CF_64B1FAE4E6C9","movements":[{"easing":"cubic_in","class":"TargetPanoramaCameraMovement","targetYaw":-18.98,"yawSpeed":2.56},{"class":"TargetPanoramaCameraMovement","targetYaw":55.32,"yawSpeed":2.56},{"easing":"cubic_out","class":"TargetPanoramaCameraMovement","targetYaw":60,"yawSpeed":2.56}]},{"class":"PanoramaCameraSequence","id":"sequence_C2A62EE6_C813_C4F3_41E6_5D4E2FECF6DA","movements":[{"easing":"cubic_in","class":"TargetPanoramaCameraMovement","targetYaw":-11.3,"yawSpeed":3.91},{"class":"TargetPanoramaCameraMovement","targetYaw":84.14,"yawSpeed":3.91},{"easing":"cubic_out","class":"TargetPanoramaCameraMovement","targetYaw":90,"yawSpeed":3.91}]},{"maps":[],"class":"HotspotPanoramaOverlay","items":[{"pitch":-44.71,"class":"HotspotPanoramaOverlayImage","yaw":-13.76,"data":{"label":"Polygon"},"hfov":72.08,"distance":50,"vfov":39.28,"image":{"class":"ImageResource","levels":[{"height":232,"url":"media/panorama_C28F5CB1_C813_CB51_41E1_BF74E3B22DEE_HS_oa6bofru.webp","class":"ImageResourceLevel","width":474}]}}],"areas":["this.HotspotPanoramaOverlayArea_6713CFD9_68C0_17B5_41CE_D1C1324D8FA8"],"enabledInCardboard":true,"useHandCursor":true,"id":"overlay_67721FBB_68C0_17F5_4185_73BA688E2326","data":{"label":"Polygon"}},{"maps":[],"class":"HotspotPanoramaOverlay","items":["this.HotspotPanoramaOverlayTextImage_6679BED9_68C0_19B5_41B5_BA876524BE75"],"areas":["this.HotspotPanoramaOverlayArea_67D55F21_68C0_1895_41CD_A88DD88BC8A9"],"enabledInCardboard":true,"useHandCursor":true,"id":"overlay_66027EDC_68C0_19B3_41D3_308561A2E996","data":{"label":"Text"}},{"id":"HotspotPanoramaOverlayArea_6713CFD9_68C0_17B5_41CE_D1C1324D8FA8","displayTooltipInTouchScreens":true,"class":"HotspotPanoramaOverlayArea","mapColor":"image"},{"distance":50,"data":{"label":"Text"},"id":"HotspotPanoramaOverlayTextImage_6679BED9_68C0_19B5_41B5_BA876524BE75","image":{"class":"ImageResource","levels":["this.imlevel_6732FF71_68C0_7775_41CD_E1546B67E6A0"]},"roll":-11.91,"pitch":-44.85,"class":"HotspotPanoramaOverlayImage","yaw":-6.03,"vfov":8.56,"rotationX":-38.2,"hfov":36.55},{"id":"HotspotPanoramaOverlayArea_67D55F21_68C0_1895_41CD_A88DD88BC8A9","displayTooltipInTouchScreens":true,"class":"HotspotPanoramaOverlayArea","mapColor":"any"},{"class":"ImageResourceLevel","url":trans('imlevel_6732FF71_68C0_7775_41CD_E1546B67E6A0.url'),"id":"imlevel_6732FF71_68C0_7775_41CD_E1546B67E6A0","height":94.22,"width":415.87}],"backgroundColorRatios":[0],"gap":10,"scrollBarMargin":2,"scrollBarColor":"#000000","propagateClick":false,"class":"Player","width":"100%","height":"100%","scripts":{"copyObjRecursively":TDV.Tour.Script.copyObjRecursively,"setValue":TDV.Tour.Script.setValue,"unregisterKey":TDV.Tour.Script.unregisterKey,"setPlayListSelectedIndex":TDV.Tour.Script.setPlayListSelectedIndex,"shareSocial":TDV.Tour.Script.shareSocial,"setLocale":TDV.Tour.Script.setLocale,"pauseGlobalAudiosWhilePlayItem":TDV.Tour.Script.pauseGlobalAudiosWhilePlayItem,"startPanoramaWithModel":TDV.Tour.Script.startPanoramaWithModel,"_getObjectsByTags":TDV.Tour.Script._getObjectsByTags,"setMainMediaByName":TDV.Tour.Script.setMainMediaByName,"copyToClipboard":TDV.Tour.Script.copyToClipboard,"clone":TDV.Tour.Script.clone,"startPanoramaWithCamera":TDV.Tour.Script.startPanoramaWithCamera,"textToSpeech":TDV.Tour.Script.textToSpeech,"_getPlayListsWithViewer":TDV.Tour.Script._getPlayListsWithViewer,"getStateTextToSpeech":TDV.Tour.Script.getStateTextToSpeech,"openLink":TDV.Tour.Script.openLink,"pauseGlobalAudio":TDV.Tour.Script.pauseGlobalAudio,"_initSplitViewer":TDV.Tour.Script._initSplitViewer,"getMediaByTags":TDV.Tour.Script.getMediaByTags,"stopTextToSpeech":TDV.Tour.Script.stopTextToSpeech,"updateDeepLink":TDV.Tour.Script.updateDeepLink,"setObjectsVisibility":TDV.Tour.Script.setObjectsVisibility,"pauseGlobalAudios":TDV.Tour.Script.pauseGlobalAudios,"_initTwinsViewer":TDV.Tour.Script._initTwinsViewer,"assignObjRecursively":TDV.Tour.Script.assignObjRecursively,"historyGoBack":TDV.Tour.Script.historyGoBack,"getPlayListWithItem":TDV.Tour.Script.getPlayListWithItem,"quizResumeTimer":TDV.Tour.Script.quizResumeTimer,"playAudioList":TDV.Tour.Script.playAudioList,"isCardboardViewMode":TDV.Tour.Script.isCardboardViewMode,"getMainViewer":TDV.Tour.Script.getMainViewer,"getPixels":TDV.Tour.Script.getPixels,"createTweenModel3D":TDV.Tour.Script.createTweenModel3D,"mixObject":TDV.Tour.Script.mixObject,"existsKey":TDV.Tour.Script.existsKey,"getOverlays":TDV.Tour.Script.getOverlays,"setObjectsVisibilityByID":TDV.Tour.Script.setObjectsVisibilityByID,"setMediaBehaviour":TDV.Tour.Script.setMediaBehaviour,"isPanorama":TDV.Tour.Script.isPanorama,"startMeasurement":TDV.Tour.Script.startMeasurement,"stopMeasurement":TDV.Tour.Script.stopMeasurement,"resumeGlobalAudios":TDV.Tour.Script.resumeGlobalAudios,"historyGoForward":TDV.Tour.Script.historyGoForward,"getFirstPlayListWithMedia":TDV.Tour.Script.getFirstPlayListWithMedia,"getPanoramaOverlaysByTags":TDV.Tour.Script.getPanoramaOverlaysByTags,"setObjectsVisibilityByTags":TDV.Tour.Script.setObjectsVisibilityByTags,"playGlobalAudioWhilePlayActiveMedia":TDV.Tour.Script.playGlobalAudioWhilePlayActiveMedia,"downloadFile":TDV.Tour.Script.downloadFile,"setEndToItemIndex":TDV.Tour.Script.setEndToItemIndex,"getMediaHeight":TDV.Tour.Script.getMediaHeight,"setOverlayBehaviour":TDV.Tour.Script.setOverlayBehaviour,"setDirectionalPanoramaAudio":TDV.Tour.Script.setDirectionalPanoramaAudio,"getKey":TDV.Tour.Script.getKey,"getComponentByName":TDV.Tour.Script.getComponentByName,"getPlayListItems":TDV.Tour.Script.getPlayListItems,"toggleVR":TDV.Tour.Script.toggleVR,"htmlToPlainText":TDV.Tour.Script.htmlToPlainText,"keepCompVisible":TDV.Tour.Script.keepCompVisible,"takeScreenshot":TDV.Tour.Script.takeScreenshot,"playGlobalAudioWhilePlay":TDV.Tour.Script.playGlobalAudioWhilePlay,"disableVR":TDV.Tour.Script.disableVR,"setSurfaceSelectionHotspotMode":TDV.Tour.Script.setSurfaceSelectionHotspotMode,"toggleMeasurement":TDV.Tour.Script.toggleMeasurement,"setOverlaysVisibility":TDV.Tour.Script.setOverlaysVisibility,"cleanAllMeasurements":TDV.Tour.Script.cleanAllMeasurements,"init":TDV.Tour.Script.init,"executeAudioAction":TDV.Tour.Script.executeAudioAction,"getOverlaysByTags":TDV.Tour.Script.getOverlaysByTags,"playGlobalAudio":TDV.Tour.Script.playGlobalAudio,"triggerOverlay":TDV.Tour.Script.triggerOverlay,"setModel3DCameraSpot":TDV.Tour.Script.setModel3DCameraSpot,"executeAudioActionByTags":TDV.Tour.Script.executeAudioActionByTags,"executeJS":TDV.Tour.Script.executeJS,"getPlayListItemByMedia":TDV.Tour.Script.getPlayListItemByMedia,"visibleComponentsIfPlayerFlagEnabled":TDV.Tour.Script.visibleComponentsIfPlayerFlagEnabled,"showComponentsWhileMouseOver":TDV.Tour.Script.showComponentsWhileMouseOver,"updateMediaLabelFromPlayList":TDV.Tour.Script.updateMediaLabelFromPlayList,"quizPauseTimer":TDV.Tour.Script.quizPauseTimer,"getGlobalAudio":TDV.Tour.Script.getGlobalAudio,"getComponentsByTags":TDV.Tour.Script.getComponentsByTags,"cleanSelectedMeasurements":TDV.Tour.Script.cleanSelectedMeasurements,"executeFunctionWhenChange":TDV.Tour.Script.executeFunctionWhenChange,"_initItemWithComps":TDV.Tour.Script._initItemWithComps,"setMeasurementsVisibility":TDV.Tour.Script.setMeasurementsVisibility,"getMediaByName":TDV.Tour.Script.getMediaByName,"setComponentVisibility":TDV.Tour.Script.setComponentVisibility,"autotriggerAtStart":TDV.Tour.Script.autotriggerAtStart,"showPopupMedia":TDV.Tour.Script.showPopupMedia,"toggleMeasurementsVisibility":TDV.Tour.Script.toggleMeasurementsVisibility,"createTween":TDV.Tour.Script.createTween,"setModel3DCameraWithCurrentSpot":TDV.Tour.Script.setModel3DCameraWithCurrentSpot,"changeBackgroundWhilePlay":TDV.Tour.Script.changeBackgroundWhilePlay,"getActiveMediaWithViewer":TDV.Tour.Script.getActiveMediaWithViewer,"setOverlaysVisibilityByTags":TDV.Tour.Script.setOverlaysVisibilityByTags,"showPopupImage":TDV.Tour.Script.showPopupImage,"setMapLocation":TDV.Tour.Script.setMapLocation,"initAnalytics":TDV.Tour.Script.initAnalytics,"resumePlayers":TDV.Tour.Script.resumePlayers,"sendAnalyticsData":TDV.Tour.Script.sendAnalyticsData,"_initTTSTooltips":TDV.Tour.Script._initTTSTooltips,"getActivePlayerWithViewer":TDV.Tour.Script.getActivePlayerWithViewer,"changeOpacityWhilePlay":TDV.Tour.Script.changeOpacityWhilePlay,"setStartTimeVideo":TDV.Tour.Script.setStartTimeVideo,"loadFromCurrentMediaPlayList":TDV.Tour.Script.loadFromCurrentMediaPlayList,"showPopupPanoramaOverlay":TDV.Tour.Script.showPopupPanoramaOverlay,"quizShowScore":TDV.Tour.Script.quizShowScore,"setStartTimeVideoSync":TDV.Tour.Script.setStartTimeVideoSync,"getPlayListsWithMedia":TDV.Tour.Script.getPlayListsWithMedia,"updateIndexGlobalZoomImage":TDV.Tour.Script.updateIndexGlobalZoomImage,"setModel3DCameraSequence":TDV.Tour.Script.setModel3DCameraSequence,"getOverlaysByGroupname":TDV.Tour.Script.getOverlaysByGroupname,"setMeasurementUnits":TDV.Tour.Script.setMeasurementUnits,"quizSetItemFound":TDV.Tour.Script.quizSetItemFound,"getMediaFromPlayer":TDV.Tour.Script.getMediaFromPlayer,"initOverlayGroupRotationOnClick":TDV.Tour.Script.initOverlayGroupRotationOnClick,"changePlayListWithSameSpot":TDV.Tour.Script.changePlayListWithSameSpot,"showPopupPanoramaVideoOverlay":TDV.Tour.Script.showPopupPanoramaVideoOverlay,"getActivePlayersWithViewer":TDV.Tour.Script.getActivePlayersWithViewer,"getPlayListItemIndexByMedia":TDV.Tour.Script.getPlayListItemIndexByMedia,"quizShowTimeout":TDV.Tour.Script.quizShowTimeout,"stopGlobalAudios":TDV.Tour.Script.stopGlobalAudios,"setPanoramaCameraWithCurrentSpot":TDV.Tour.Script.setPanoramaCameraWithCurrentSpot,"quizStart":TDV.Tour.Script.quizStart,"setMainMediaByIndex":TDV.Tour.Script.setMainMediaByIndex,"registerKey":TDV.Tour.Script.registerKey,"restartTourWithoutInteraction":TDV.Tour.Script.restartTourWithoutInteraction,"fixTogglePlayPauseButton":TDV.Tour.Script.fixTogglePlayPauseButton,"stopAndGoCamera":TDV.Tour.Script.stopAndGoCamera,"quizShowQuestion":TDV.Tour.Script.quizShowQuestion,"getAudioByTags":TDV.Tour.Script.getAudioByTags,"setPanoramaCameraWithSpot":TDV.Tour.Script.setPanoramaCameraWithSpot,"getModel3DInnerObject":TDV.Tour.Script.getModel3DInnerObject,"showWindow":TDV.Tour.Script.showWindow,"cloneGeneric":TDV.Tour.Script.cloneGeneric,"setComponentsVisibilityByTags":TDV.Tour.Script.setComponentsVisibilityByTags,"getQuizTotalObjectiveProperty":TDV.Tour.Script.getQuizTotalObjectiveProperty,"skip3DTransitionOnce":TDV.Tour.Script.skip3DTransitionOnce,"getMediaWidth":TDV.Tour.Script.getMediaWidth,"syncPlaylists":TDV.Tour.Script.syncPlaylists,"openEmbeddedPDF":TDV.Tour.Script.openEmbeddedPDF,"getCurrentPlayerWithMedia":TDV.Tour.Script.getCurrentPlayerWithMedia,"cloneBindings":TDV.Tour.Script.cloneBindings,"quizFinish":TDV.Tour.Script.quizFinish,"translate":TDV.Tour.Script.translate,"enableVR":TDV.Tour.Script.enableVR,"setCameraSameSpotAsMedia":TDV.Tour.Script.setCameraSameSpotAsMedia,"stopGlobalAudio":TDV.Tour.Script.stopGlobalAudio,"startModel3DWithCameraSpot":TDV.Tour.Script.startModel3DWithCameraSpot,"initQuiz":TDV.Tour.Script.initQuiz,"getRootOverlay":TDV.Tour.Script.getRootOverlay,"updateVideoCues":TDV.Tour.Script.updateVideoCues,"toggleTextToSpeechComponent":TDV.Tour.Script.toggleTextToSpeechComponent,"clonePanoramaCamera":TDV.Tour.Script.clonePanoramaCamera,"textToSpeechComponent":TDV.Tour.Script.textToSpeechComponent,"getPanoramaOverlayByName":TDV.Tour.Script.getPanoramaOverlayByName,"getCurrentPlayers":TDV.Tour.Script.getCurrentPlayers,"pauseCurrentPlayers":TDV.Tour.Script.pauseCurrentPlayers},"watermark":false};
if (script['data'] == undefined)
    script['data'] = {};
script['data']['translateObjs'] = translateObjs, script['data']['createQuizConfig'] = function () {
    var a = {};
    return this['get']('data')['translateObjs'] = translateObjs, a;
}, TDV['PlayerAPI']['defineScript'](script);
//# sourceMappingURL=script_device.js.map
})();
//Generated with v2025.1.36, Fri May 22 2026
//