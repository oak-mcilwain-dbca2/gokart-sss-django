<template>
  <div id="menu-tab-tracking" class="tabs-panel">
    <div class="row collapse">
      <div class="columns">
        <ul id="tracking-tabs" class="tabs">
          <li class="tabs-title is-active">
            <a class="label" aria-selected="true">Resource Tracking</a>
          </li>
        </ul>
      </div>
    </div>
    <div id="tracking-tab-panels" class="row collapse">
      <div class="columns">
        <div class="tabs-content vertical" data-tabs-content="tracking-tabs">
          <div v-cloak id="tracking-list-tab" class="tabs-panel is-active">
            <div id="tracking-list-controller-container">
              <div class="tool-slice row collapse">
                <div class="small-12">
                  <div class="expanded button-group">
                    <a
                      v-for="(t, index) in toolsWithoutNames"
                      :key="index"
                      class="button button-tool"
                      :class="{ selected: t.name == annotations.tool.name }"
                      :title="t.label"
                      @click="annotations.setTool(t)"
                      >{{ annotations.icon(t) }}</a
                    >
                  </div>
                  <div class="row resetmargin">
                    <div
                      v-for="(t, index) in toolsWithNames"
                      :key="index"
                      class="small-6"
                      :class="{ rightmargin: index % 2 === 0 }"
                    >
                      <a
                        class="expanded secondary button"
                        :class="{ selected: t.name == annotations.tool.name }"
                        :title="t.label"
                        @click="annotations.setTool(t)"
                        >{{ annotations.icon(t) }} {{ t.label }}</a
                      >
                    </div>
                  </div>
                </div>
              </div>
              <div class="row">
                <div class="small-9 columns">
                  <div class="row">
                    <div class="switch tiny">
                      <input
                        id="resourcesInViewport"
                        class="switch-input"
                        type="checkbox"
                        :checked="viewportOnly"
                        @change="toggleViewportOnly"
                      />
                      <label class="switch-paddle" for="resourcesInViewport">
                        <span class="show-for-sr">Viewport resources only</span>
                      </label>
                    </div>
                    <label for="resourcesInViewport" class="side-label"
                      >Restrict to viewport ({{ extentFeaturesSize }}/{{
                        featurelistSize
                      }})</label
                    >
                  </div>
                </div>
                <div
                  class="small-3 columns"
                  style="text-align: right; padding-right: 0px"
                >
                  <span
                    style="cursor: pointer"
                    @click="showToggles = !showToggles"
                    ><i
                      :class="[
                        'fa',
                        showToggles
                          ? 'fa-angle-double-up'
                          : 'fa-angle-double-down',
                      ]"
                      aria-hidden="true"
                    ></i>
                    Toggles</span
                  >
                </div>
              </div>
              <div v-show="showToggles">
                <div class="row">
                  <div class="switch tiny">
                    <input
                      id="toggleDBCAResourceLabels"
                      class="switch-input"
                      type="checkbox"
                      :disabled="clippedOnly"
                      :checked="showDBCAResource"
                      @change="showDBCAResource = !showDBCAResource"
                    />
                    <label class="switch-paddle" for="toggleDBCAResourceLabels">
                      <span class="show-for-sr">Show DBCA Resources</span>
                    </label>
                  </div>
                  <label for="toggleDBCAResourceLabels" class="side-label"
                    >Show DBCA Resources</label
                  >
                </div>

                <div class="row">
                  <div class="switch tiny">
                    <input
                      id="toggleDFESResourceLabels"
                      class="switch-input"
                      type="checkbox"
                      :disabled="clippedOnly"
                      :checked="showDFESResource"
                      @change="showDFESResource = !showDFESResource"
                    />
                    <label class="switch-paddle" for="toggleDFESResourceLabels">
                      <span class="show-for-sr">Show DFES Resources</span>
                    </label>
                  </div>
                  <label for="toggleDFESResourceLabels" class="side-label"
                    >Show DFES Resources</label
                  >
                </div>

                <div class="row">
                  <div class="switch tiny">
                    <input
                      id="toggleOtherExternalResourceLabels"
                      class="switch-input"
                      type="checkbox"
                      :disabled="clippedOnly"
                      :checked="showOtherExternalResource"
                      @change="
                        showOtherExternalResource = !showOtherExternalResource
                      "
                    />
                    <label
                      class="switch-paddle"
                      for="toggleOtherExternalResourceLabels"
                    >
                      <span class="show-for-sr"
                        >Show Other Aviation Resources</span
                      >
                    </label>
                  </div>
                  <label for="toggleDBCAResourceLabels" class="side-label"
                    >Show Other Aviation Resources</label
                  >
                </div>

                <div class="row">
                  <div class="switch tiny">
                    <input
                      id="toggleResourceLabels"
                      class="switch-input"
                      type="checkbox"
                      :checked="resourceLabels"
                      :disabled="featureLabelDisabled"
                      @change="toggleResourceLabels"
                    />
                    <label class="switch-paddle" for="toggleResourceLabels">
                      <span class="show-for-sr">Display resource labels</span>
                    </label>
                  </div>
                  <label for="toggleResourceLabels" class="side-label"
                    >Display resource labels</label
                  >
                </div>

                <div class="row">
                  <div class="switch tiny">
                    <input
                      id="toggleResourceDirections"
                      class="switch-input"
                      type="checkbox"
                      :checked="resourceDirections"
                      :disabled="featureDirDisabled"
                      @change="toggleResourceDirections"
                    />
                    <label class="switch-paddle" for="toggleResourceDirections">
                      <span class="show-for-sr"
                        >Display resource directions</span
                      >
                    </label>
                  </div>
                  <label for="toggleResourceDirections" class="side-label"
                    >Display resource directions</label
                  >
                </div>

                <div class="row">
                  <div class="switch tiny">
                    <input
                      id="toggleResourceInfo"
                      class="switch-input"
                      type="checkbox"
                      :disabled="!hoverInfoSwitchable"
                      :checked="hoverInfo"
                      @change="toggleHoverInfo"
                    />
                    <label class="switch-paddle" for="toggleResourceInfo">
                      <span class="show-for-sr"
                        >Display hovering resource info</span
                      >
                    </label>
                  </div>
                  <label for="toggleResourceInfo" class="side-label"
                    >Display hovering resource info</label
                  >
                </div>

                <div class="row">
                  <div class="small-12">
                    <div class="columns">
                      <div class="row">
                        <div class="switch tiny">
                          <input
                            id="clippedResourceOnly"
                            v-model="clippedOnly"
                            class="switch-input"
                            :disabled="clippedFeatures.length === 0"
                            type="checkbox"
                            @change="updateCQLFilter()"
                          />
                          <label
                            class="switch-paddle"
                            for="clippedResourceOnly"
                          >
                            <span class="show-for-sr"
                              >Show saved selection</span
                            >
                          </label>
                        </div>
                        <label
                          for="clippedResourceOnly"
                          style="side-label"
                          class="side-label"
                          >Show saved selection
                        </label>
                        <a
                          class="button tiny secondary"
                          title="Save selection"
                          style="
                            margin-top:;
                            margin-bottom: 5px;
                            padding-top: 6px;
                            padding-left: 1px;
                            padding-right: 1px;
                            padding-bottom: 0;
                            border: 0;
                            height: 24px;
                            font-size: 0.73rem;
                            background-color: #2199e8;
                          "
                          :disabled="selectedFeaturesSize === 0"
                          @click="clipToSelection()"
                        >
                          Save selection ({{ selectedFeaturesSize }})
                        </a>
                        ({{ clippedFeatures.length }})
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="row collapse">
                <div class="small-6 columns">
                  <select
                    v-model="groupFilter"
                    name="select"
                    :disabled="clippedOnly"
                    @change="updateCQLFilter()"
                  >
                    <option value="" selected>All resources</option>
                    <option value="symbolid LIKE '%aircraft'">Aircraft</option>
                    <option value="symbolid LIKE '%comms_bus'">
                      Communications Bus
                    </option>
                    <option value="symbolid LIKE '%gang_truck'">
                      Gang Truck
                    </option>
                    <option value="symbolid LIKE '%heavy_duty'">
                      Heavy Duty
                    </option>
                    <option
                      value="(symbolid LIKE '%heavy_duty' OR symbolid LIKE '%gang_truck')"
                    >
                      Gang Truck and Heavy Duty
                    </option>
                    <option value="symbolid LIKE '%light_unit'">
                      Light Unit
                    </option>
                    <option
                      value="(symbolid LIKE '%dozer' OR symbolid LIKE '%grader' OR symbolid LIKE '%loader')"
                    >
                      Machinery
                    </option>
                    <option
                      value="(symbolid LIKE '%2_wheel_drive' OR symbolid LIKE '%4_wheel_drive_passenger' OR symbolid LIKE '%4_wheel_drive_ute')"
                    >
                      Other Light Fleet
                    </option>
                  </select>
                </div>
                <div class="small-6 columns">
                  <input
                    v-model="search"
                    type="search"
                    placeholder="Find a resource"
                    @keyup="updateFeatureFilter(500)"
                  />
                </div>
              </div>
              <div class="row">
                <div class="small-7">
                  <div class="columns">
                    <div class="row">
                      <div class="switch tiny">
                        <input
                          id="resourceHistory"
                          v-model="toggleHistory"
                          class="switch-input"
                          type="checkbox"
                          @change="clearHistory"
                        />
                        <label class="switch-paddle" for="resourceHistory">
                          <span class="show-for-sr">Query history</span>
                        </label>
                      </div>
                      <label for="resourceHistory" class="side-label"
                        >Query history</label
                      >
                    </div>
                  </div>
                </div>
                <div class="small-5">
                  <a
                    title="Zoom to selected"
                    class="button"
                    @click="map.zoomToSelected()"
                    ><i class="fa fa-search"></i
                  ></a>
                  <a
                    title="Download list as geoJSON"
                    class="button"
                    :href="`${selectRevision && env.resourceTrackingService}/devices/download`"
                    ><i class="fa fa-download"></i
                  ></a>
                  <!-- TODO: Without the v-if here it has an issues because downloadCsvUrl tries to access selectedFeatures before it's set -->
                  <a
                    v-if="selectedFeatures"
                    title="Download all or selected as CSV"
                    class="button"
                    :href="`${selectRevision && env.resourceTrackingService}/devices/download/?format=csv&${downloadCsvUrl}`"
                    target="_blank"
                    ><i class="fa fa-table"></i
                  ></a>
                </div>
              </div>
              <div v-show="toggleHistory" id="history-panel">
                <div class="row collapse tool-slice">
                  <div class="small-2">
                    <label for="historyFrom">From:</label>
                  </div>
                  <div class="small-5">
                    <DateTimeInput
                      id="historyFromDate"
                      v-model="historyFromDate"
                      class="span2"
                      placeholder="YYYY-MM-DD HH:mm"
                      :min="minDate"
                      :max="historyToDate || maxDate"
                      :disabled="historyRange !== '-1'"
                    />
                  </div>
                  <div class="small-5">
                    <select v-model="historyRange" name="select">
                      <option value="21001">Last hour</option>
                      <option value="21003">Last 3 hours</option>
                      <option value="21024">Last 24 hours</option>
                      <option value="31007">Last 7 days</option>
                      <option value="31030">Last 30 days</option>
                      <option value="-1">User Defined</option>
                    </select>
                  </div>
                </div>
                <div class="row collapse tool-slice">
                  <div class="small-2">
                    <label for="historyTo">To:</label>
                  </div>
                  <div class="small-5">
                    <DateTimeInput
                      id="historyToDate"
                      v-model="historyToDate"
                      class="span2"
                      placeholder="YYYY-MM-DD HH:mm"
                      :min="historyFromDate || minDate"
                      :max="maxDate"
                      :disabled="historyRange !== '-1'"
                    />
                  </div>
                  <div class="small-3"></div>
                  <div class="small-2">
                    <button
                      :disabled="queryHistoryDisabled"
                      class="button"
                      style="float: right"
                      @click="historyCQLFilter"
                    >
                      Go
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div
              id="tracking-list"
              class="layers-flexibleframe scroller"
              style="margin-left: -15px; margin-right: -15px"
            >
              <template v-for="(f, index) in featurelist" :key="index">
                <div
                  v-if="showFeature(f)"
                  class="row feature-row"
                  :class="{ 'feature-selected': isFeatureSelected(f) }"
                  @click="toggleSelect(f)"
                >
                  <div class="columns">
                    <a
                      v-if="
                        !['tracplus', 'dfes'].includes(
                          f.get('source_device_type'),
                        )
                      "
                      title="Edit resource"
                      :href="`${env.resourceTrackingService}/devices/${f.get('id')}/update/`"
                      :target="env.resourceTrackingService"
                      class="button tiny secondary float-right"
                      @click.stop.prevent="editResource($event)"
                      ><i class="fa fa-pencil"></i
                    ></a>

                    <div class="feature-title">
                      <img
                        :id="`device-icon-${f.get('id')}`"
                        class="feature-icon"
                        :src="featureIconSrc(f)"
                      />
                      {{ f.get('label') }}
                      <i
                        ><small>({{ ago(f.get('seen')) }})</small></i
                      >
                    </div>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { mapState } from 'pinia';

import { debounce } from 'lodash-es';

import Feature from 'ol/Feature';
import Collection from 'ol/Collection';

import Text from 'ol/style/Text';
import Style from 'ol/style/Style';
import Stroke from 'ol/style/Stroke';
import Icon from 'ol/style/Icon';

import { containsCoordinate } from 'ol/extent';

import Point from 'ol/geom/Point';
import LineString from 'ol/geom/LineString';

import { unByKey } from 'ol/Observable';

import { editResource, getDateRange, nextDate, checkPermission } from '@/utils';

import env from '@/config/env';

import {
  TRACKING_FIELDS,
  RIN_SYMBOLS,
  TRACKING_TINTS,
} from '@/config/tracking';

import directionSvg from '@/assets/symbols/device/direction.svg';
import externalDSvg from '@/assets/symbols/device/external_d.svg';
import dfesGenericSvg from '@/assets/symbols/device/dfes_generic.svg';
import externalESvg from '@/assets/symbols/device/external_e.svg';

import DateTimeInput from '@/components/forms/DateTimeInput.vue';

import { useActiveStore } from '@/stores/active';
import { useSystemSettingStore } from '@/stores/systemSetting';
import { useSettingsStore } from '@/stores/settings';
import { useAnnotationsStore } from '@/stores/annotations';
import { useLoadingStore } from '@/stores/loading';
import { useStateStore } from '@/stores/state';
import { useMapStore } from '@/stores/map';
import { useInfoStore } from '@/stores/info';
import { useCatalogueStore } from '@/stores/catalogue';
import { useExportStore } from '@/stores/export';
import { useUserStore } from '@/stores/user';
import { useLayoutStore } from '@/stores/layout';

import { assetUrl } from '@/utils/assets';

export default {
  components: {
    DateTimeInput,
  },
  setup() {
    return {
      directionSvg,
      externalDSvg,
      dfesGenericSvg,
      externalESvg,
      fields: TRACKING_FIELDS,
      rinSymbols: RIN_SYMBOLS,
      tints: TRACKING_TINTS,
    };
  },
  data() {
    return {
      env,
      trackingStatus: null,
      toggleHistory: false,
      showToggles: false,
      clippedOnly: false,
      search: '',
      groupFilter: '',
      sourceflag: 3,
      tools: [],
      historyRange: '21001',
      features: new Collection(),
      extentFeaturesSize: 0,
      featureLabelDisabled: false,
      featureDirDisabled: false,
      clippedFeatures: [],
      historyFromDate: '',
      historyToDate: '',
      revision: 1,
      selectRevision: 1,
      featureCollection: null,
      resolutionChanged: null,
      styleWithDirection: null,
      debouncedUpdateFeatureFilter: null,
      debouncedUpdateCQLFilter: null,
      debouncedUpdateViewport: null,
      trackingListenerKeys: [],
    };
  },
  computed: {
    ...mapState(useLayoutStore, [
      'screenHeight',
      'leftPanelHeadHeight',
      'hintsHeight',
    ]),
    ...mapState(useSettingsStore, {
      viewportOnly: (store) => store.settings.viewportOnly,
      resourceDirections: (store) => store.settings.resourceDirections,
      resourceLabels: (store) => store.settings.resourceLabels,
      hoverInfo: (store) => store.settings.hoverInfo,
    }),
    ...mapState(useStateStore, ['activeMenu']),
    ...mapState(useUserStore, ['whoami']),
    ...mapState(useAnnotationsStore, ['hoverInfoSwitchable']),
    mapReady() {
      return useMapStore().ready;
    },
    annotationsReady() {
      return useAnnotationsStore().ready;
    },
    mapAndAnnotationsReady() {
      return this.mapReady && this.annotationsReady;
    },
    map() {
      return useMapStore()?.component;
    },
    active() {
      return useActiveStore().component;
    },
    annotations() {
      return useAnnotationsStore().component;
    },
    info() {
      return useInfoStore().component;
    },
    systemSetting() {
      return useSystemSettingStore();
    },
    setting() {
      return useSettingsStore();
    },
    catalogue() {
      return useCatalogueStore().component;
    },
    export() {
      return useExportStore().component;
    },
    loading() {
      return useLoadingStore();
    },
    minDate() {
      return `${moment().subtract(10, 'years').format('YYYY-MM-DD')}T00:00`;
    },
    maxDate() {
      return `${moment().format('YYYY-MM-DD')}T23:59`;
    },
    isTrackingMapLayerHidden() {
      return this.active?.isHidden(this.trackingMapLayer);
    },
    isHistoryMapLayerHidden() {
      return this.active?.isHidden(this.historyMapLayer);
    },
    selectedFeatures() {
      return this.annotations?.getSelectedFeatures('tracking');
    },
    selectedFeaturesSize() {
      return this.selectRevision && this.selectedFeatures?.getLength();
    },
    queryHistoryDisabled() {
      return !(
        this.selectRevision &&
        this.selectedFeatures &&
        this.selectedFeatures.getLength() &&
        this.historyFromDate !== ''
      );
    },
    toolsWithoutNames() {
      return this.tools.filter((tool) => tool.showName === undefined);
    },

    toolsWithNames() {
      return this.tools.filter((tool) => tool.showName === true);
    },
    showOtherExternalResource: {
      get() {
        return (this.sourceflag & 1) === 1;
      },
      set(show) {
        this.setSourceFlag(1, show);
      },
    },
    showDBCAResource: {
      get() {
        return (this.sourceflag & 2) === 2;
      },
      set(show) {
        this.setSourceFlag(2, show);
      },
    },
    showDFESResource: {
      get() {
        return (this.sourceflag & 4) === 4;
      },
      set(show) {
        this.setSourceFlag(4, show);
      },
    },
    trackingLayer() {
      return this.catalogue?.getLayer(env.resourceTrackingLiveLayer);
    },
    trackingMapLayer() {
      return this.map ? this.map.getMapLayer(this.trackingLayer) : undefined;
    },
    historyLayer() {
      return this.catalogue?.getLayer(env.resourceTrackingHistoryLayer);
    },
    historyMapLayer() {
      return this.map ? this.map.getMapLayer(this.historyLayer) : undefined;
    },
    featurelist() {
      try {
        return this.revision && this.featureCollection.getArray();
      } catch {
        return [];
      }
    },
    featurelistSize() {
      try {
        return this.revision && this.featureCollection.getLength();
      } catch {
        return 0;
      }
    },
    hasFeatureFilter() {
      return this.search && this.search.trim() ? true : false;
    },
    downloadCsvUrl() {
      let deviceFilter = '';
      if (this.selectedFeatures.getLength() > 0) {
        deviceFilter = `deviceid__in=${this.selectedFeatures
          .getArray()
          .map((o) => {
            return o.get('deviceid');
          })
          .join(',')}`;
      }
      // TODO: This console log just old debugging or useful for something?
      // console.log(deviceFilter);
      return deviceFilter;
    },
  },
  watch: {
    mapAndAnnotationsReady: {
      immediate: true,
      handler(ready) {
        if (ready) {
          this.initialiseTracking();
        }
      },
    },
    isTrackingMapLayerHidden(newValue, oldValue) {
      if (newValue === undefined || oldValue === undefined) {
        //layer is turned on or turned off
      } else if (this.map.resolution >= 0.003) {
        //label is turned on, but resolution is not less than 0.003
      } else {
        //label is enabled, hiding/showing tracking layer requires resetting the style text.
        this.trackingMapLayer.changed();
      }
    },
    isHistoryMapLayerHidden(newValue, oldValue) {
      if (newValue === undefined || oldValue === undefined) {
        //layer is turned on or turned off
      } else if (this.map.resolution >= 0.003) {
        //label is turned on, but resolution is not less than 0.003
      } else {
        //label is enabled, hiding/showing tracking layer requires resetting the style text.
        this.historyMapLayer.changed();
      }
    },
    resourceLabels() {
      this.showResourceLabelsOrDirections();
    },
    resourceDirections() {
      this.showResourceLabelsOrDirections();
    },
    toggleHistory() {
      this.adjustHeight();
    },
    showToggles() {
      this.adjustHeight();
    },
    sourceflag() {
      this.updateCQLFilter(1000);
    },
    historyRange() {
      this.changeHistoryRange();
    },
  },
  mounted() {
    const vm = this;
    vm.trackingStatus = this.loading.register(
      'tracking',
      'Resource Tracking Component',
    );
    vm.featureCollection = new Collection();

    this.changeHistoryRange();

    const resourceTrackingStyleFunc = function (layerId) {
      return function (feat, res) {
        //var feat = this;
        //var feat = res;
        // cache styles for performance
        const style = vm.map.cacheStyle(
          (feature) => {
            const src = vm.map.getBlob(feature, ['icon', 'tint'], vm.tints);

            if (!src) {
              return false;
            }
            return new Style({
              image: new Icon({
                src,
                scale: 0.5,
              }),
              text: new Text({
                offsetX: 12,
                textAlign: 'left',
                font: '12px Helvetica,Roboto,Arial,sans-serif',
                stroke: new Stroke({
                  color: '#fff',
                  width: 4,
                }),
              }),
              stroke: new Stroke({
                color: [52, 101, 164, 0.6],
                width: 4.0,
              }),
            });
          },
          feat,
          ['icon', 'tint'],
        );
        if (style[0].getText && style[0].getText()) {
          if (
            res < 0.003 &&
            vm.resourceLabels &&
            !vm.active?.isHidden(vm.map.getMapLayer(layerId))
          ) {
            style[0].getText().setText(feat.get('label'));
          } else {
            style[0].getText().setText('');
          }
        }
        if (res < 0.003 && vm.resourceDirections) {
          const heading = feat.get('heading');
          const speed = feat.get('velocity');
          if (heading !== undefined && (heading !== 0 || speed !== 0)) {
            //style.getImage().setRotation( (heading + 90) / 180 * Math.PI )
            if (!vm.styleWithDirection) {
              vm.styleWithDirection = style.concat([
                new Style({
                  image: new Icon({
                    src: directionSvg,
                    scale: 1,
                  }),
                }),
              ]);
            } else {
              [vm.styleWithDirection[0]] = style;
            }
            vm.styleWithDirection[1]
              .getImage()
              .setRotation((heading / 180) * Math.PI);
            return vm.styleWithDirection;
          }
        }
        return style;
      };
    };
    const deviceLabel = function (device) {
      let name;

      //var callsign_display = device.get('callsign_display');
      const callsign = device.get('callsign');
      const registration = device.get('registration');
      /*if (!district || district == 'Aviation' || district == 'Other'){
			if (!callsign_display || rin_symbols.indexOf(symbol) === -1){
                name = registration
            } else {
                name = callsign_display +' '+ registration
            }
        } else {
	    if (!callsign_display || rin_symbols.indexOf(symbol) === -1){
                name = district +' '+ registration
            } else {
                name = callsign_display +' '+ registration
            }
        }
        return name*/
      //name = callsign_display +' '+ registration
      name = `${callsign} ${registration}`;
      name = name.replace('null', '');
      return name;
    };
    const addResourceFunc = function (styleFunc) {
      return function (f) {
        const now = moment();
        const timestamp = moment(f.get('seen'));
        let tint = 'red';
        if (now.diff(timestamp, 'hours') < 24) {
          tint = 'orange';
        }
        if (now.diff(timestamp, 'hours') < 3) {
          tint = 'yellow';
        }
        if (now.diff(timestamp, 'hours') < 1) {
          tint = 'green';
        }
        if (f.get('source_device_type') === 'dfes') {
          f.set('icon', [externalDSvg, dfesGenericSvg], true);
        } else if (f.get('source_device_type') === 'tracplus') {
          f.set(
            'icon',
            [
              externalESvg,
              assetUrl(
                `../../assets/symbols/device/${f.get('symbolid')}.svg`,
                import.meta.url,
              ),
            ],
            true,
          );
        } else {
          f.set(
            'icon',
            assetUrl(
              `../../assets/symbols/device/${f.get('symbolid')}.svg`,
              import.meta.url,
            ),
            true,
          );
        }
        f.set('tint', tint, true);
        f.set('originalTint', tint, true);
        f.set('label', deviceLabel(f), true);
        f.set('time', timestamp.toLocaleString(), true);
        // Set a different vue template for rendering
        f.set('partialId', 'resourceInfo', true);
        // Set id for select tools
        f.set('selectId', f.get('deviceid'), true);
        f.setStyle(styleFunc, true);
      };
    };

    const deviceExtraHoverLabel = function (device) {
      const symbol = device.get('symbol');
      let returnLabel = '';
      let callsignLabel = '';
      const callsignDisplay = device.get('callsign_display');
      let currentDriverLabel = '';
      let uLabel = '';
      const currentDriver = ` ${device.get('current_driver') || ''}`;
      const usualDriver = ` ${device.get('usual_driver') || ''}`;
      const usualLocation = ` ${device.get('usual_location') || ''}`;
      const contractorLabel = `Contractor: ${device.get('contractor_details') || ''}`;

      // Set "Callsign" Label for "Light vehicles" (no RIN)

      if (callsignDisplay && !this.rinSymbols.includes(symbol)) {
        callsignLabel = `Callsign: ${callsignDisplay}`;
      }

      // Set "Usual" Label
      if (usualDriver !== ' ') {
        uLabel += `Usual driver:${usualDriver}`;
        if (usualLocation !== ' ') {
          uLabel += `, Location:${usualLocation}`;
        }
      } else if (usualLocation !== ' ') {
        uLabel += `Usual location:${usualLocation}`;
      }

      // Set "Current" Label
      if (currentDriver !== ' ') {
        currentDriverLabel += `Current driver:${currentDriver}`;
      }

      // Generate Full Label
      if (callsignLabel !== '') {
        returnLabel += callsignLabel;
      }
      if (callsignLabel !== '' && currentDriverLabel !== '') {
        returnLabel += `<br>${currentDriverLabel}`;
      } else if (currentDriverLabel !== '') {
        returnLabel += currentDriverLabel;
      }
      if (
        (currentDriverLabel !== '' || callsignLabel !== '') &&
        uLabel !== ''
      ) {
        returnLabel += `<br>${uLabel}`;
      } else if (uLabel !== '') {
        returnLabel += uLabel;
      }
      if (
        (currentDriverLabel !== '' || uLabel !== '') &&
        contractorLabel !== 'Contractor: '
      ) {
        returnLabel += `<br>${contractorLabel}`;
      } else if (contractorLabel !== 'Contractor: ') {
        returnLabel += contractorLabel;
      }

      return returnLabel;
    };

    const _addResourceFunc = addResourceFunc(
      resourceTrackingStyleFunc(env.resourceTrackingLiveLayer),
    );

    useStateStore().fixedLayers.push(
      {
        type: 'WFSLayer',
        // name: 'Resource Tracking',
        name: 'DBCA Resource Tracking (Live)',
        id: env.resourceTrackingLiveLayer,
        features: vm.featureCollection,
        cql_filter: vm.getSourceFilter(),
        getFeatureInfo(f) {
          const extraDeviceLabel = deviceExtraHoverLabel(f);
          return {
            name: f.get('label'),
            img: vm.map.getBlob(f, ['icon', 'tint']),
            comments: `(${vm.ago(f.get('seen'))} ago, Heading:${f.get(
              'heading',
            )}&deg;)<br>${extraDeviceLabel}`,
          };
        },
        refresh: 60,
        onerror(status, message) {
          vm.trackingStatus.phaseFailed(
            'load_resources',
            `${status} : ${message}`,
          );
        },
        onload(loadType, vectorSource, features) {
          function processResources() {
            $.each(features, (index, f) => {
              _addResourceFunc(f);
            });

            if (vm.selectedFeatures.getLength() > 0) {
              let loadedFeature;
              for (
                let index = vm.selectedFeatures.getLength() - 1;
                index >= 0;
                index--
              ) {
                const f = vm.selectedFeatures.item(index);
                loadedFeature = features.find((f1) => {
                  return f1.get('deviceid') === f.get('deviceid');
                });
                if (loadedFeature) {
                  vm.selectedFeatures.setAt(index, loadedFeature);
                } else {
                  vm.selectedFeatures.removeAt(index);
                }
              }
            }

            vm.features.clear();
            vm.features.extend(features.sort(vm.featureOrder));
            vm.updateViewport(0);
            vm.updateFeatureFilter(0);
            //remove nonexisted deviceid from clippedFeatures
            if (loadType === 'querySavedSelection') {
              for (
                let index = vm.clippedFeatures.length - 1;
                index >= 0;
                index--
              ) {
                if (
                  !features.find((f) => {
                    return f.get('deviceid') === vm.clippedFeatures[index];
                  })
                ) {
                  vm.clippedFeatures.splice(index, 1);
                }
              }
            }
            vm.trackingStatus.phaseEnd('load_resources');
          }

          // TODO: Move editVehicle permission caching into the user Pinia store.
          // Keep the lazy permission check, but manage it through a store action
          // rather than mutating whoami directly.
          if (vm.whoami.editVehicle === null && features.length > 0) {
            const f = features.find(
              (feature) => feature.get('source_device_type') !== 'tracplus',
            );
            if (f) {
              checkPermission(
                `${env.resourceTrackingService}/devices/${f.get('id')}/update/`,
                'GET',
                (allowed) => {
                  vm.whoami.editVehicle = allowed;

                  processResources();
                },
              );
            } else {
              processResources();
            }
          } else {
            processResources();
          }
        },
      },
      {
        type: 'WFSLayer',
        // name: 'Resource Tracking History',
        name: 'DBCA Resource Tracking History (Live)',
        id: env.resourceTrackingHistoryLayer,
        onadd: (function (addResource) {
          return function (f) {
            if (f.getGeometry() instanceof Point) {
              addResource(f);
            }
          };
        })(
          addResourceFunc(
            resourceTrackingStyleFunc(env.resourceTrackingHistoryLayer),
          ),
        ),
        cql_filter: false,
        getFeatureInfo(f) {
          if (f.getGeometry() instanceof Point) {
            const name = deviceLabel(f);
            const extraDeviceLabel = deviceExtraHoverLabel(f);
            return {
              name,
              img: vm.map.getBlob(f, ['icon', 'tint']),
              comments: `(${f.get('label')}, Heading:${f.get(
                'heading',
              )}&deg;)<br>${extraDeviceLabel}`,
            };
          } else {
            return {
              name: f.get('name'),
              img: vm.map.getBlob(f, ['icon', 'tint']),
              comments: `(${f.get('startTime')} - ${f.get('endTime')})`,
            };
          }
        },
        onload(loadType, vectorSource, features, defaultOnload) {
          defaultOnload(loadType, vectorSource, features);
          // callback to draw the line trail after the points information is loaded
          const devices = {};
          // group by device
          features.forEach((feature) => {
            const deviceid = feature.get('deviceid');
            if (!(deviceid in devices)) {
              devices[deviceid] = [];
            }
            devices[deviceid].push(feature);
          });
          Object.keys(devices).forEach((device) => {
            // sort by timestamp
            devices[device].sort(vm.featureOrder);
            // pull the coordinates
            const coords = devices[device].map((point) => {
              point.set(
                'label',
                moment(point.get('seen')).format('MMM DD HH:mm'),
              );
              return point.getGeometry().getCoordinates();
            });
            // create a new linestring
            const [f] = devices[device];
            const name = deviceLabel(f);
            const feature = new Feature({
              name: `${name} path`,
              icon: f.get('icon'),
              tint: f.get('tint'),
              endTime: moment(f.get('seen')).format('MMM DD HH:mm'),
              startTime: moment(devices[device].at(-1).get('seen')).format(
                'MMM DD HH:mm',
              ),
              geometry: new LineString(coords),
            });
            vectorSource.addFeature(feature);
          });
        },
      },
    );
  },
  beforeUnmount() {
    this.debouncedUpdateFeatureFilter?.cancel();
    this.debouncedUpdateViewport?.cancel();
    this.debouncedUpdateCQLFilter?.cancel();
    this.resolutionChanged?.cancel();

    this.trackingListenerKeys.forEach((key) => {
      unByKey(key);
    });

    this.trackingListenerKeys = [];
  },
  methods: {
    editResource,
    getDateRange,
    nextDate,
    checkPermission,
    initialiseTracking() {
      const vm = this;

      if (vm.trackingListenerKeys.length === 0) {
        vm.trackingListenerKeys.push(
          vm.map.olMap.getView().on('propertychange', () => {
            vm.updateViewport();
          }),
        );

        vm.trackingListenerKeys.push(
          vm.selectedFeatures.on('add', () => {
            vm.selectRevision += 1;
          }),
          vm.selectedFeatures.on('remove', () => {
            vm.selectRevision += 1;
          }),
        );

        vm.trackingListenerKeys.push(
          vm.map.olMap.on('removeLayer', (ev) => {
            if (ev.mapLayer.get('id') === env.resourceTrackingLiveLayer) {
              vm.features.clear();
              vm.featureCollection.clear();
            }
          }),
        );

        vm.resolutionChanged = debounce(() => {
          vm.featureLabelDisabled =
            vm.map.olMap.getView().getResolution() >= 0.003;
          vm.featureDirDisabled =
            vm.map.olMap.getView().getResolution() >= 0.003;
        }, 200);

        vm.resolutionChanged();
        vm.trackingListenerKeys.push(
          vm.map.olMap.getView().on('change:resolution', () => {
            vm.resolutionChanged();
          }),
        );
      }

      $.each([vm.annotations.ui.defaultPan], (index, t) => {
        t.scope = t.scope || [];
        t.scope.push('tracking');
      });

      vm.tools = vm.annotations.tools.filter((t) => {
        return t.scope && t.scope.includes('tracking');
      });

      const tools = [
        {
          name: 'Resourcetracking Select',
          label: 'Select',
          icon: 'fa-mouse-pointer',
          scope: ['tracking'],
          selectedFeatures: vm.selectedFeatures,
          keepSelection: true,
          interactions: [
            vm.annotations.dragSelectInterFactory({
              listeners: {
                selected() {
                  vm.scrollToSelected();
                },
              },
            }),
            vm.annotations.polygonSelectInterFactory({
              listeners: {
                selected() {
                  vm.scrollToSelected();
                },
              },
            }),
            vm.annotations.selectInterFactory({
              listeners: {
                selected() {
                  vm.scrollToSelected();
                },
              },
            }),
          ],
          onSet() {
            vm.annotations.ui.dragSelectInter.setMulti(true);
            vm.annotations.ui.selectInter.setMulti(true);
          },
          comments: [
            {
              name: 'Tips',
              description: [
                "Select all features using shortcut key 'Ctrl + A'",
                'Select features using mouse.',
                "Hold 'Ctrl' to enable polygon selection",
                "Delete selected features using key 'Del'",
              ],
            },
          ],
        },
      ];

      tools.forEach((tool) => {
        vm.annotations.tools.push(tool);
      });
    },
    toggleHoverInfo(event) {
      useSettingsStore().settings.hoverInfo = event.target.checked;
      useExportStore().component.saveState();
    },
    adjustHeight() {
      if (this.activeMenu === 'tracking') {
        $('#tracking-list').height(
          this.screenHeight -
            this.leftPanelHeadHeight -
            41 -
            $('#tracking-list-controller-container').height() -
            this.hintsHeight,
        );
      }
    },
    changeHistoryRange() {
      const format = 'YYYY-MM-DDTHH:mm';

      if (this.historyRange === '-1') {
        // Preserve existing custom dates.
        if (this.historyFromDate) {
          return;
        }

        // Default custom range to the last hour.
        const [from, to] = getDateRange(21001, format);

        this.historyFromDate = from || '';
        this.historyToDate = to || '';
        return;
      }

      const [from, to] = getDateRange(this.historyRange, format);

      this.historyFromDate = from || '';
      this.historyToDate = to || '';
    },
    historyDateFilter() {
      if (this.historyRange !== '-1') {
        this.changeHistoryRange();
      }

      const parseDate = (value, label) => {
        if (!value) {
          return null;
        }

        const normalized = value.replace('T', ' ');
        const date = moment(normalized, 'YYYY-MM-DD HH:mm', true);

        if (!date.isValid()) {
          throw new Error(`Invalid ${label} date.`);
        }

        return date;
      };

      const startDate = parseDate(this.historyFromDate, 'start');
      const endDate = parseDate(this.historyToDate, 'end');

      if (!startDate && !endDate) {
        throw new Error('Please specify a history range.');
      }

      if (endDate?.isAfter(moment())) {
        throw new Error('End date cannot be in the future.');
      }

      if (startDate && endDate && !startDate.isBefore(endDate)) {
        throw new Error('Start date must be earlier than end date.');
      }

      const formatDate = (date) => date.utc().format('YYYY-MM-DDTHH:mm:ssZ');

      if (startDate && endDate) {
        return `seen BETWEEN '${formatDate(startDate)}' AND '${formatDate(
          nextDate(endDate, 'YYYY-MM-DD HH:mm'),
        )}'`;
      }

      if (startDate) {
        return `seen >= '${formatDate(startDate)}'`;
      }

      return `seen < '${formatDate(nextDate(endDate, 'YYYY-MM-DD HH:mm'))}'`;
    },
    setSourceFlag(flag, show) {
      if (show === null || show === undefined) {
        //toggle
        this.sourceflag = this.sourceflag ^ flag;
      } else if (show && (this.sourceflag & flag) === 0) {
        //flag is off
        this.sourceflag += flag;
      } else if (!show && (this.sourceflag & flag) === flag) {
        //flag is on
        this.sourceflag -= flag;
      }
    },
    getSourceFilter() {
      if (
        this.showDBCAResource &&
        this.showDFESResource &&
        this.showOtherExternalResource
      ) {
        return null;
      } else if (
        !this.showDBCAResource &&
        !this.showDFESResource &&
        !this.showOtherExternalResource
      ) {
        throw new Error('Please choose at least one resource source.');
      }
      let filter = '';
      if (this.showDBCAResource) {
        filter +=
          "'fleetcare','iriditrak','dplus','spot','other','netstar','mp70'";
      }
      if (this.showDFESResource) {
        if (filter !== '') {
          filter += ',';
        }
        filter += "'dfes'";
      }
      if (this.showOtherExternalResource) {
        if (filter !== '') {
          filter += ',';
        }
        filter += "'tracplus'";
      }
      return `source_device_type in (${filter})`;
    },
    ago(time) {
      const now = moment();
      if (now.diff(moment(time), 'days') === 1) {
        return `${now.diff(moment(time), 'days')} day`;
      } else if (now.diff(moment(time), 'days') > 1) {
        return `${now.diff(moment(time), 'days')} days`;
      } else if (now.diff(moment(time), 'hours') === 1) {
        return `${now.diff(moment(time), 'hours')} hr`;
      } else if (now.diff(moment(time), 'hours') > 1) {
        return `${now.diff(moment(time), 'hours')} hrs`;
      } else if (now.diff(moment(time), 'minutes') === 1) {
        return `${now.diff(moment(time), 'minutes')} min`;
      } else if (now.diff(moment(time), 'minutes') < 1) {
        return '<1 min';
      } else {
        return `${now.diff(moment(time), 'minutes')} mins`;
      }
    },
    scrollToSelected() {
      if (this.selectedFeatures.getLength() === 0) {
        return;
      }
      let index = -1;

      for (let i = 0; i < this.featureCollection.getLength(); i++) {
        if (this.showFeature(this.featureCollection.item(i))) {
          index += 1;
          if (
            this.featureCollection.item(i) === this.selectedFeatures.item(0)
          ) {
            break;
          }
        }
      }
      if (index >= 0) {
        const listElement = document.getElementById('tracking-list');
        if (index < listElement.children.length) {
          listElement.scrollTop +=
            listElement.children[index].getBoundingClientRect().top -
            listElement.getBoundingClientRect().top;
        }
      }
    },
    toggleSelect(f) {
      if (this.isFeatureSelected(f)) {
        this.selectedFeatures.remove(f);
      } else {
        this.selectedFeatures.push(f);
      }
    },
    toggleViewportOnly() {
      this.viewportOnly = !this.viewportOnly;
      this.export.saveState();
    },
    toggleResourceLabels() {
      this.resourceLabels = !this.resourceLabels;
      this.export.saveState();
    },
    showResourceLabelsOrDirections() {
      const vm = this;
      $.each(
        [this.trackingMapLayer, this.historyMapLayer],
        (index, mapLayer) => {
          if (mapLayer && !vm.active?.isHidden(mapLayer)) {
            mapLayer.changed();
          }
        },
      );
    },
    toggleResourceDirections() {
      this.resourceDirections = !this.resourceDirections;
      this.export.saveState();
    },
    showFeature(feat) {
      return this.revision && (!this.viewportOnly || feat.inViewport);
    },
    featureIconSrc(f) {
      const vm = this;
      return (
        vm.selectRevision &&
        this.map.getBlob(f, ['icon', 'originalTint'], this.tints, () => {
          $(`#device-icon-${f.get('id')}`).attr('src', vm.featureIconSrc(f));
        })
      );
    },
    isFeatureSelected(f) {
      return (
        this.selectedFeatures.getArray().findIndex((o) => {
          return f === o;
        }) >= 0
      );
    },
    downloadList() {
      let list;
      if (this.viewportOnly) {
        list = this.featureCollection.getArray().filter((f) => {
          return f.inViewport;
        });
      } else {
        list = this.featureCollection.getArray();
      }
      this.export.exportVector(list, 'trackingdata');
    },
    clearHistory() {
      const { historyLayer } = this;
      if (!this.toggleHistory) {
        historyLayer.cql_filter = 'clearhistorylayer';
        this.catalogue.onLayerChange(historyLayer, false);
      }
    },
    updateCQLFilter(wait) {
      if (!this.debouncedUpdateCQLFilter) {
        this.debouncedUpdateCQLFilter = debounce(
          () => this.applyCQLFilter(),
          500,
        );
      }

      if (wait === 0) {
        this.debouncedUpdateCQLFilter.cancel();
        this.applyCQLFilter();
      } else {
        this.debouncedUpdateCQLFilter();
      }
    },
    applyCQLFilter() {
      const { groupFilter } = this;
      let deviceFilter = '';
      const sourceFilter = this.getSourceFilter();

      if (this.clippedOnly) {
        if (this.clippedFeatures.length > 0) {
          deviceFilter = `deviceid in ('${this.clippedFeatures.join("','")}')`;
        } else {
          this.clippedOnly = false;
        }
      }

      let cqlFilter = '';

      if (deviceFilter) {
        cqlFilter = deviceFilter;
      } else if (groupFilter && sourceFilter) {
        cqlFilter = `(${groupFilter}) and (${sourceFilter})`;
      } else if (groupFilter) {
        cqlFilter = groupFilter;
      } else if (sourceFilter) {
        cqlFilter = sourceFilter;
      }

      if (cqlFilter === this.trackingLayer.cql_filter) {
        return;
      }

      this.trackingLayer.cql_filter = cqlFilter;

      this.trackingMapLayer.set('updated', moment().toLocaleString());

      this.trackingMapLayer
        .getSource()
        .loadSource(deviceFilter ? 'querySavedSelection' : 'query');
    },
    historyCQLFilter() {
      const { historyLayer } = this;
      const deviceFilter = `deviceid in ('${this.selectedFeatures
        .getArray()
        .map((feature) => feature.get('deviceid'))
        .join("','")}')`;
      historyLayer.cql_filter = `${deviceFilter} and ${this.historyDateFilter()}`;
      if (this.catalogue.onLayerChange(historyLayer, true)) {
        //Add history layer into the map. need to add to the hoverable
        this.info.hoverable.push(this.historyMapLayer);
      } else {
        //history layer is already turned on, manually load the history source
        const source = this.map.getMapLayer(historyLayer).getSource();
        source.loadSource('query');
      }
    },
    featureFilter(f) {
      const search = this.search ? this.search.toLowerCase().trim() : '';
      const found =
        !search ||
        this.fields.some((key) => {
          return `${f.get(key)}`.toLowerCase().includes(search);
        });
      return found;
    },
    featureOrder(a, b) {
      const as = a.get('seen');
      const bs = b.get('seen');
      if (as < bs) {
        return 1;
      } else if (as > bs) {
        return -1;
      }
      return 0;
    },
    //filter the loaded features
    updateFeatureFilter(wait) {
      if (!this.debouncedUpdateFeatureFilter) {
        this.debouncedUpdateFeatureFilter = debounce(
          () => this.applyFeatureFilter(),
          500,
        );
      }

      if (wait === 0) {
        this.debouncedUpdateFeatureFilter.cancel();
        this.applyFeatureFilter();
      } else {
        this.debouncedUpdateFeatureFilter();
      }
    },

    applyFeatureFilter() {
      let list = this.features.getArray();

      if (this.hasFeatureFilter) {
        list = list.filter(this.featureFilter);
      }

      this.featureCollection.clear();
      this.featureCollection.extend(list);
      this.setExtentFeatureSize();

      if (this.selectedFeatures.getLength() > 0) {
        if (list.length === 0) {
          this.selectedFeatures.clear();
          this.clippedFeatures.splice(0, this.clippedFeatures.length);
        } else {
          for (
            let index = this.selectedFeatures.getLength() - 1;
            index >= 0;
            index--
          ) {
            if (!list.includes(this.selectedFeatures.item(index))) {
              this.selectedFeatures.removeAt(index);
            }
          }
        }
      }

      this.revision += 1;
    },
    setExtentFeatureSize() {
      let size = 0;
      this.featureCollection.forEach((feat) => {
        if (feat.inViewport) {
          ++size;
        }
      });
      this.extentFeaturesSize = size;
    },
    updateViewport(wait) {
      if (!this.debouncedUpdateViewport) {
        this.debouncedUpdateViewport = debounce(
          () => this.applyViewportUpdate(),
          500,
        );
      }

      if (wait === 0) {
        this.debouncedUpdateViewport.cancel();
        this.applyViewportUpdate();
      } else {
        this.debouncedUpdateViewport();
      }
    },

    applyViewportUpdate() {
      const viewportExtent = this.map.extent;

      this.features.forEach((feat) => {
        feat.inViewport =
          feat.getGeometry() &&
          containsCoordinate(
            viewportExtent,
            feat.getGeometry().getCoordinates(),
          );
      });

      this.setExtentFeatureSize();

      if (this.viewportOnly) {
        this.revision += 1;
      }
    },
    clipToSelection() {
      if (this.selectedFeatures.getLength() === 0) {
        return;
      }
      this.clippedFeatures.splice(0, this.clippedFeatures.length);
      for (let index = 0; index < this.selectedFeatures.getLength(); index++) {
        this.clippedFeatures.push(
          this.selectedFeatures.item(index).get('deviceid'),
        );
      }
      if (this.clippedOnly) {
        this.updateCQLFilter();
      }
    },
    //filter the loaded features based on report name and fire number
    setup() {
      //restore the selected features
      this.annotations.restoreSelectedFeatures();

      // enable resource tracking layer, if disabled
      if (!this.trackingMapLayer) {
        this.catalogue.onLayerChange(this.trackingLayer, true);
      } else if (this.active?.isHidden(this.trackingMapLayer)) {
        this.active.toggleHidden(this.trackingMapLayer);
      }

      this.annotations.selectable.push(this.trackingMapLayer);
      this.info.hoverable.push(this.trackingMapLayer);
      if (this.historyMapLayer) {
        this.info.hoverable.push(this.historyMapLayer);
      }
      this.annotations.setTool();

      this.$nextTick(this.adjustHeight);
    },
    teardown() {
      this.annotations.selectable.splice(0, this.annotations.selectable.length);
    },
  },
};
</script>
<style>
#historyFromDate,
#historyToDate {
  cursor: pointer;
}
</style>
