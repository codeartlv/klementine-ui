<span {{ $attributes->class(['badge', 'theme-'.$theme, $appearanceClass, $pill ? 'rounded-pill' : null]) }}>{{ $slot }}{{ $label }}</span>
