<template>
    <section class="menu-screen" aria-label="Damian Jankowski portfolio">
      <svg class="name-trails" :class="`shape-${selected.id}`" viewBox="0 0 1600 900" role="img" aria-label="Damian Jankowski">
        <defs>
          <path id="trail-one" d="M-180,590 C180,790 540,440 920,510 C1180,560 1380,500 1780,390" />
          <path id="trail-two" d="M-120,340 C240,300 470,420 760,360 C1100,290 1380,260 1720,180" />
          <path id="trail-three" d="M-180,720 C160,620 430,820 760,700 C1030,600 1330,700 1780,520" />
          <path id="trail-four" d="M900,-40 C780,180 1060,280 920,430 C820,540 1080,660 980,940" />
        </defs>

        <g class="trail trail--one">
          <text>
            <textPath href="#trail-one" startOffset="0%">
              damian jankowski &nbsp; damian jankowski &nbsp; damian jankowski &nbsp; damian jankowski
              <animate attributeName="startOffset" from="0%" to="-42%" dur="18s" repeatCount="indefinite" />
            </textPath>
          </text>
        </g>
        <g class="trail trail--two">
          <text>
            <textPath href="#trail-two" startOffset="-18%">
              damian jankowski &nbsp; damian jankowski &nbsp; damian jankowski &nbsp; damian jankowski
              <animate attributeName="startOffset" from="-18%" to="-60%" dur="23s" repeatCount="indefinite" />
            </textPath>
          </text>
        </g>
        <g class="trail trail--three">
          <text>
            <textPath href="#trail-three" startOffset="-8%">
              damian jankowski &nbsp; damian jankowski &nbsp; damian jankowski &nbsp; damian jankowski
              <animate attributeName="startOffset" from="-8%" to="-50%" dur="20s" repeatCount="indefinite" />
            </textPath>
          </text>
        </g>
        <g class="trail trail--four">
          <text>
            <textPath href="#trail-four" startOffset="-8%">
              damian jankowski &nbsp; damian jankowski &nbsp; damian jankowski &nbsp; damian jankowski
              <animate attributeName="startOffset" from="-8%" to="-50%" dur="26s" repeatCount="indefinite" />
            </textPath>
          </text>
        </g>
      </svg>
    </section>
</template>

<script setup lang="ts">
const selected = useState<(typeof sections)[number]>("selectedSection")
</script>
