import React from "react";
import "./BirdAvatar.scss";

const BirdAvatar = ({ mode }) => {
  const caption =
    mode === "login"
      ? "Снова в тенях? Заходи."
      : "Новый силуэт в ночи.";

  return (
    <section className="bird-avatar">
      <div className="bird-avatar__scene">
        {/* Неоновый ореол */}
        <div className="bird-avatar__halo" />

        {/* Праща-силуэт */}
        <div className="bird-avatar__sling">
          <div className="bird-avatar__sling-post bird-avatar__sling-post--left" />
          <div className="bird-avatar__sling-post bird-avatar__sling-post--right" />
          <div className="bird-avatar__sling-band" />
          <div className="bird-avatar__sling-base" />
        </div>

        {/* Птица-инкогнито */}
        <div className="bird-avatar__bird">
          {/* Хвост */}
          <div className="bird-avatar__tail">
            <span />
            <span />
            <span />
          </div>

          {/* Тело */}
          <div className="bird-avatar__body">
            <div className="bird-avatar__coat" />
            <div className="bird-avatar__belly" />

            {/* Шляпа */}
            <div className="bird-avatar__hat">
              <div className="bird-avatar__hat-brim" />
              <div className="bird-avatar__hat-crown">
                <div className="bird-avatar__hat-band" />
              </div>
            </div>

            {/* Лицо: очки на глазах */}
            <div className="bird-avatar__face">
              <div className="bird-avatar__glasses">
                <div className="bird-avatar__glass">
                  <div className="bird-avatar__glass-inner" />
                  <div className="bird-avatar__pupil" />
                </div>
                <div className="bird-avatar__bridge" />
                <div className="bird-avatar__glass">
                  <div className="bird-avatar__glass-inner" />
                  <div className="bird-avatar__pupil" />
                </div>
              </div>

              {/* Брови */}
              <div className="bird-avatar__brow bird-avatar__brow--left" />
              <div className="bird-avatar__brow bird-avatar__brow--right" />

              {/* Клюв */}
              <div className="bird-avatar__beak">
                <div className="bird-avatar__beak-top" />
                <div className="bird-avatar__beak-bottom" />
              </div>
            </div>

            {/* Крылья */}
            <div className="bird-avatar__wing bird-avatar__wing--left" />
            <div className="bird-avatar__wing bird-avatar__wing--right" />
          </div>

          {/* Тень под птицей */}
          <div className="bird-avatar__shadow" />
        </div>
      </div>

      <p className="bird-avatar__caption">{caption}</p>
    </section>
  );
};

export default BirdAvatar;
